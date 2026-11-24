
let paypalCarregado = false;

// Carregar PayPal
async function iniciarPayPal() {

    try {

        const resposta = await fetch("/api/config");
        const config = await resposta.json();

        if (!resposta.ok || !config.clientId) {
            throw new Error("Client ID não encontrado");
        }

        const script = document.createElement("script");

        script.src =
            `https://www.paypal.com/sdk/js?client-id=${config.clientId}&currency=BRL&intent=capture`;

        script.onload = () => {
            paypalCarregado = true;
            console.log("PayPal carregado!");
        };

        script.onerror = () => {
            console.error("Erro ao carregar PayPal");
        };

        document.head.appendChild(script);

    } catch (erro) {
        console.error("Erro na inicialização:", erro);
    }
}

// Comprar GTA
async function comprarGTA(produto) {

    if (!paypalCarregado) {
        alert("Aguarde o carregamento do PayPal.");
        return;
    }

    const container = document.getElementById("paypal-checkout");

    container.innerHTML = "";

    try {

        await paypal.Buttons({

            createOrder: async () => {

                const resposta = await fetch("/api/orders", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ produto })
                });

                const dados = await resposta.json();

                if (!resposta.ok) {
                    throw new Error(dados.erro);
                }

                return dados.id;
            },

            onApprove: async (data) => {

                const resposta = await fetch(
                    `/api/orders/${data.orderID}/capture`,
                    { method: "POST" }
                );

                const resultado = await resposta.json();

                if (!resposta.ok || !resultado.sucesso) {
                    throw new Error(resultado.erro);
                }

                alert("Pagamento aprovado com sucesso!");

            },

            onError: (erro) => {
                console.error(erro);
                alert("Erro ao processar pagamento.");
            }

        }).render("#paypal-checkout");

        container.scrollIntoView({
            behavior: "smooth"
        });

    } catch (erro) {

        console.error(erro);
        alert("Não foi possível iniciar o pagamento.");

    }
}

iniciarPayPal();
