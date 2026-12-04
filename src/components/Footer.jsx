import { Container } from "react-bootstrap"
const Year  = new Date().getFullYear()

const Footer = ()=>{
    return <Container  as={'footer'} fluid className="text-center bg-dark text-light p-3">
        <p>EPICODE - copyright {Year} </p>
    </Container>
}
export default Footer