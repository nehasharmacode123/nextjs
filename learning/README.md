# Route group

🎯 When should YOU use parallel routes?
Beginner-friendly use cases:

✅ Use @modal when:
You want a popup/modal but don’t want page refresh

Example: product details popup, login popup

✅ Use @analytics when:
You want a sidebar loaded separately

Example: notifications, chat, ads, analytics

These allow parts of the UI to render separately and without refreshing main content.

.

🧠 What is @modal in the simplest way?

👉 It is just a folder that allows a modal (popup) to open using a URL — without changing your main page.

📌 Why do we use it? (Very easy explanation)

Without @modal:

If you open a popup page → the main page goes away

You lose scroll position

UI refreshes

You feel like you went to another page

With @modal:

The main page stays visible

Only the popup shows

No refresh

Better user experience





