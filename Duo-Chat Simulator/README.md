# Duo-Chat Simulator

A small front-end project that simulates a chat between two people on one screen. You pick who's talking (P1 or P2), type a message, and it shows up as a chat bubble: P1 on the right, P2 on the left. Messages are saved in the browser, so they're still there after a refresh.

I built this to practice DOM manipulation and localStorage in vanilla JavaScript, and to try out a neo-brutalist style with Tailwind CSS.

## Features

- Switch between two senders, P1 and P2
- Send messages with the Send button or the Enter key
- Messages are saved in localStorage and load back when you reopen the page
- Clear button deletes the whole chat, after asking for confirmation
- Input clears and stays focused after each message
- Chat scrolls to the newest message automatically
- Separate error messages for an empty message and a missing sender
- Messages are shown with `textContent`, so any HTML typed in (or saved in storage) displays as plain text
- Bold borders, hard shadows, a hover effect and a flip-in animation on new messages

## Tech Stack

- HTML
- Tailwind CSS
- JavaScript (no frameworks)
- localStorage

## Project Structure

```
duo-chat-simulator/
├── index.html
├── script.js
└── README.md
```

## Getting Started

Clone the repo:

```bash
git clone https://github.com/your-username/duo-chat-simulator.git
cd duo-chat-simulator
```

Then open `index.html` in your browser. You can also run it with the Live Server extension in VS Code.

## How It Works

The script uses five elements from the HTML:

| ID | Element | Purpose |
|---|---|---|
| `#chatMessages` | div | Chat window where messages appear |
| `#messageInput` | input | Text box for the message |
| `#senderSelect` | select | Choose P1 or P2 (`none` is the placeholder) |
| `#sendBtn` | button | Sends the message |
| `#clearBtn` | button | Deletes all messages |

### Sending a message

When you click Send or press Enter, `showMsg()` checks that the text isn't empty and that a sender is selected. If both are fine, it:

1. Draws the message with `makeBubble()`, using the class `p1` or `p2`. Tailwind's `[&.p1]` and `[&.p2]` variants use that class to set the side, the color and the corner shape.
2. Adds the message to the `chats` array as `{ person, msg }`.
3. Saves the array to localStorage with `JSON.stringify`.
4. Clears the input and scrolls to the bottom.

### Loading saved messages

When the page opens, the script checks localStorage for saved chats. If it finds any, `loadMessages()` reads them with `JSON.parse`, draws each one with `makeBubble()` and scrolls to the newest message.

Only the sender and the text are saved, not the HTML. This keeps storage small, and old messages always use the current styling.

### Clearing the chat

The Clear button shows a confirm popup. If you click OK, it empties the chat window and the `chats` array and removes the saved data from localStorage.

Note: auto-scroll only works if `#chatMessages` has a fixed height and `overflow-y-auto`.

## Future Improvements

- Show errors inline instead of using `alert()`
- Add timestamps to messages
- Support more than two senders
- Add `aria-live` for screen reader support
- Make it a real-time chat with WebSockets
