import { useParams } from "react-router";

export default function Product() {
    const {product} = useParams()

    return (
        <h2>Here is the page for {product}</h2>
    )

}