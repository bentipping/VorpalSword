import Menu from "../../components/layout/Menu";

export default function RootLayout({ children, home }){
  return <html>
    <title>Vorpal Sword</title>
    <body>
      <main>
        <Menu>{children}</Menu>
        </main>
    </body>
  </html>
}
