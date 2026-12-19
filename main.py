
from ai_engine import ask_ai

print("==============================")
print("       CIVICVOICE AI")
print("==============================")

while True:
    question = input("\nYou: ")

    if question.lower() == "exit":
        print("Thank you for using CivicVoice AI!")
        break

    answer = ask_ai(question)

    print("\nCivicVoice AI:", answer)
