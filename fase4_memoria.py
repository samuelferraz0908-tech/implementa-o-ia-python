from huggingface_hub import InferenceClient

TOKEN = "MEU_TOKEN_IA"

cliente = InferenceClient(model="Qwen/Qwen2.5-7B-Instruct", token=TOKEN)

# AQUI COMEÇA A MEMÓRIA
historico = [
    {"role": "system", "content": "Você é um assistente prestativo em português."}
]

print("--- AGENTE COM MEMÓRIA ---")

while True:
    pergunta = input("\nSamuel: ")
    if pergunta.lower() in ["sair", "parar"]:
        break
    # ADICIONA A SUA FALA AO HISTORICO
    historico.append({"role": "user", "content": pergunta})

    try:
        resposta = cliente.chat_completion(
            messages=historico,
            max_tokens=500
        )

        texto_ia = resposta.choices[0].message.content
        print(f"IA: {texto_ia.strip()}")

        # ADICIONA A FALA DA IA AO HISTÓRICO
        historico.append({"role": "assistant", "content": texto_ia})

    except Exception as e:
        print(f"ERRO: {e}")