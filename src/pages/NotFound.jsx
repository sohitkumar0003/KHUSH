import { Label, Btn } from '../components'

export default function NotFound() {
  return (
    <div className="page">
      <section className="notfound">
        <div className="wrap notfound__in">
          <p className="notfound__num" aria-hidden="true">404</p>
          <div>
            <Label light>Page not found</Label>
            <h1 className="h2 h2--xl">This page walked off</h1>
            <p className="lead lead--light">The link may be old or the piece may have sold out. Everything else is still here, with 90-minute delivery.</p>
            <div className="btnrow"><Btn variant="light" to="/">Go to home</Btn><Btn variant="ghost-light" to="/sale">Shop the sale</Btn></div>
          </div>
        </div>
      </section>
    </div>
  )
}
