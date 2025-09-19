import ItemContainer from "./style";

export default function ItemRepo({repo, removeRepo}) {
    return (
        <ItemContainer>
            <h3>{repo.name}</h3>
            <p>{repo.full_name}</p>
            <a target="_blank"rel="noreferrer" href={repo.html_url}>Ver repositório</a><br />
            <a className="remover" href="#" onClick={removeRepo}>Remover</a>
            <hr />
        </ItemContainer>
    )
}