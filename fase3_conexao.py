from huggingface_hub import InferenceClient

TOKEN = "MEU_TOKEN_IA"

# Usando o Qwen - ele é mais "aberto" para contas gratuitas e fala Português perfeito
cliente = InferenceClient(model="Qwen/Qwen2.5-7B-Instruct", token=TOKEN)

print("--- AGENTE DO SAMUEL (TESTE) ---")

while True:
    pergunta = input("\nSamuel: ")
    if pergunta.lower() in ["sair", "parar"]: break

    try:
        # Usando o formato de chat que o servidor novo gosta
        resposta = cliente.chat_completion(
            messages=[{"role": "user", "content": pergunta}],
            max_tokens=150
        )
        
        texto_ia = resposta.choices[0].message.content
        print(f"IA: {texto_ia.strip()}")
        
    except Exception as e:
        print(f"\n❌ Erro: {e}")
        print("DICA: Se o modelo estiver carregando, espere 15 segundos.")