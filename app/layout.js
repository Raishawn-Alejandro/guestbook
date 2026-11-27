import "./globals.css";

export const metadata = {
  title: "Guestbook",
  description: "Leave a message!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
