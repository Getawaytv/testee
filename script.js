
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;

const produtos = {
    standard: {
        nome: "GTA VI Standard Edition",
        preco: "449.90"
    },

    ultimate: {
        nome: "GTA VI Ultimate Edition",
        preco: "549.90"
    },

    upgrade: {
        nome: "Melhoria Ultimate",
        preco: "100.00"
    }
};

// Gerar token do PayPal
async function gerarToken() {

    const credenciais = Buffer.from(
        process.env.PAYPAL_CLIENT_ID + ":" +
        process.env.PAYPAL_CLIENT_SECRET
    ).toString("base64");

    const resposta = await fetch(
        `${process.env.PAYPAL_API}/v1/oauth2/token`,
        {
            method: "POST",
            headers: {
                "Authorization": `Basic ${credenciais}`,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: "grant_type=client_credentials"
        }
    );

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error("Erro ao gerar token do PayPal");
    }

    return dados.access_token;
}

// Configuração do PayPal
app.get("/api/config", (req, res) => {

    res.json({
        clientId: process.env.PAYPAL_CLIENT_ID
    });

});

// Criar pedido
app.post("/api/orders", async (req, res) => {

    try {

        const item = produtos[req.body.produto];

        if (!item) {
            return res.status(400).json({
                erro: "Produto inválido"
            });
        }

        const token = await gerarToken();

        const resposta = await fetch(
            `${process.env.PAYPAL_API}/v2/checkout/orders`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    intent: "CAPTURE",
                    purchase_units: [{
                        description: item.nome,
                        amount: {
                            currency_code: "BRL",
                            value: item.preco
                        }
                    }]
                })
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            console.error(dados);
            return res.status(400).json({
                erro: "Erro ao criar pagamento"
            });
        }

        res.json(dados);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro no servidor"
        });

    }

});

// Capturar pagamento
app.post("/api/orders/:id/capture", async (req, res) => {

    try {

        const token = await gerarToken();

        const resposta = await fetch(
            `${process.env.PAYPAL_API}/v2/checkout/orders/${encodeURIComponent(req.params.id)}/capture`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            console.error(dados);
            return res.status(400).json({
                erro: "Erro ao confirmar pagamento"
            });
        }

        if (dados.status !== "COMPLETED") {
            return res.status(400).json({
                erro: "Pagamento não concluído"
            });
        }

        res.json({
            sucesso: true,
            mensagem: "Pagamento aprovado!",
            pagamento: dados
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao confirmar pagamento"
        });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
