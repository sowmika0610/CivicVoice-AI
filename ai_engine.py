
def ask_ai(question):

    question = question.lower().strip()

    # Greetings
    if any(word in question for word in ["hello", "hi", "hey"]):
        return "Hello! Welcome to CivicVoice AI. How can I help you today?"

    # About CivicVoice
    elif "civicvoice" in question or "civic voice" in question:
        return (
            "CivicVoice AI is a project designed to "
            "provide civic information and help people "
            "understand community issues."
        )

    # Environment
    elif any(word in question for word in ["environment", "pollution", "nature"]):
        return (
            "Protecting the environment is important. "
            "We can help by reducing waste, recycling "
            "and keeping our surroundings clean."
        )

    # Water
    elif "water" in question:
        return (
            "Water conservation is important. "
            "Avoid wasting water and report leaking "
            "public water pipes to the relevant authority."
        )

    # Roads
    elif any(word in question for word in ["road", "pothole", "street"]):
        return (
            "Road maintenance is an important civic responsibility. "
            "Document the issue safely and report it to your "
            "local municipal authority."
        )

    # Waste
    elif any(word in question for word in ["garbage", "waste", "trash"]):
        return (
            "Proper waste management keeps communities clean. "
            "Separate recyclable and non-recyclable waste "
            "and use designated collection facilities."
        )

    # Education
    elif "education" in question or "school" in question:
        return (
            "Education helps communities grow. "
            "Access to quality education is an important "
            "part of community development."
        )

    # Help
    elif "help" in question:
        return (
            "I can provide basic information about roads, "
            "water, waste management, education and the environment."
        )

    else:
        return (
            "I don't have information about that topic "
            "in my current local test database. "
            "Try asking about roads, water, waste or environment."
        )
