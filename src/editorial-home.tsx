import { Bottle } from "./product-experience";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { offers, formatPrice } from "./commerce";
import { CompositionButton } from "./composition-dialog";
import { products } from "./data";
import { assetUrl } from "./paths";

const participation = "A Dra. Fernanda Vitoriano, médica, CRM-MG 41515, experimentou as amostras, falou sobre textura e cheiro e tem participação nas vendas. Isso não é indicação médica nem garantia de resultado.";
const routine = [
  ["balance", "No banho", "Espuma de limpeza", "Na região íntima, entra no lugar do sabonete que você usa no corpo todo. A espuma já sai pronta do frasco. Passe com a mão, só por fora, e enxágue. Tem própolis, pantenol e betaína. Os dois últimos ajudam a pele a continuar macia depois do banho."],
  ["hydra", "Depois do banho", "Gel hidratante", "O resto do corpo já tem o seu hidratante, e a região íntima quase sempre fica sem. Vai só na parte de fora. Leva ácido hialurônico e glicerina, que ajudam a segurar a água na pele."],
  ["fresh", "Antes de sair", "Desodorante em roll-on", "Para o suor de um dia quente, de trabalho ou de viagem. Só na parte externa. Tem pantenol, betaína e óleo de lavanda. Dá para levar na bolsa."],
] as const;
const questions = [
  ["Por que não usar só o sabonete comum?", "Se ele não te incomoda, tudo bem. O Balance foi feito para a parte externa da região íntima. O Hydra e o Fresh são para depois do banho, um para hidratar e o outro para o suor."],
  ["Posso usar todos os dias?", "Sim, na parte externa e seguindo o modo de uso de cada embalagem. Se arder, coçar ou irritar, pare de usar e fale com a sua médica."],
  ["É para usar por dentro?", "Não. Os três são só para a parte externa. A vagina não precisa ser lavada por dentro."],
  ["Serve para candidíase ou outra infecção?", "Não. Infecção precisa de diagnóstico e tratamento médico."],
  ["Estou grávida ou amamentando. Posso usar?", "Leve a lista de ingredientes para a sua médica e decida com ela."],
  ["Tem cheiro forte?", "Os três têm cheiro. Balance e Hydra levam essência, e o Balance também leva óleo de melaleuca. O Fresh leva óleo de lavanda. Se a sua pele reage a perfume, própolis ou óleo, confira os ingredientes antes."],
  ["Qual é a participação da Dra. Fernanda?", participation],
  ["E se eu não gostar?", "Você tem 7 dias depois de receber para desistir da compra. É só falar com o nosso atendimento."],
];
const flower = <span className="ornament dm-flower" aria-hidden="true"><i/></span>;
const image = (file:string) => assetUrl("images/"+file+".webp");
export function EditorialHome() {
  return <div className="dm">
    <section className="dm-top">
      <img className="dm-garden" src={image("banner-garden-20261211")} fetchPriority="high" alt="Hydra, Balance e Fresh da Dona de Mim entre flores"/>
      <div className="wrap">
        <div className="dm-lead">
          <div className="dm-label eyebrow">Dona de Mim · De corpo inteiro</div>
          <h1>Você escolhe a dedo o que passa no rosto. <em>E na região íntima, usa o quê?</em></h1>
          <p>Espuma, gel e desodorante para a parte externa. Três produtos para o banho, para depois do banho e para o resto do dia.</p>
          <a className="cta" href="#rotina">Conhecer a linha <ArrowDown size={19}/></a>
        </div>
      </div>
    </section>
    <section className="dm-story dm-space wrap" id="rotina">
      <img src={image("textura-espuma") + "?v=3973d29"} alt="Espuma delicada na palma da mão" loading="lazy" width="900" height="900"/>
      <div>{flower}<h2>O sérum você pesquisou. <em>O sabonete já estava no box.</em></h2>
      <p>O perfume, você experimentou antes de comprar. Na região íntima, vai o mesmo sabonete do corpo. Não é descuido. Quase não se fala disso, e você acaba se acostumando com a pele repuxando depois do banho ou com o receio do cheiro no fim da tarde.</p>
      <h3>Suor também tem cheiro</h3>
      <p>Na parte de fora, a região fica abafada o dia inteiro, e o suor aparece. Se o cheiro mudou, ficou forte ou vem com coceira, ardor ou corrimento, marque uma consulta antes de usar qualquer produto.</p></div>
    </section>
    <section className="dm-who"><div className="wrap"><div><h2>Quem participou</h2>{flower}</div><p>{participation}</p></div></section>
    <section id="produtos" className="dm-space wrap">
      <h2 className="dm-heading">No banho, depois do banho <em>e antes de sair</em></h2>
      <div className="dm-trio">{routine.map(([id,when,type,text],i)=>
        <article key={id} className={"joia dm-"+id}>
          <span className="halo"><Bottle id={id}/></span>
          <div className="dm-label">0{i+1} · {when}</div>
          <h3>{products[id].name}</h3><strong>{type} · {products[id].size}</strong>
          <p>{text}</p><CompositionButton id={id} compact/>
        </article>)}</div>
    </section>
    <section className="dm-compare dm-space"><div className="wrap">
      <h2 className="dm-heading">Só o sabonete do box <em>ou a linha inteira?</em></h2>
      <table><thead><tr><td/><th scope="col">Só o sabonete</th><th scope="col">Dona de Mim<br/><small>Os 3 produtos</small></th></tr></thead>
      <tbody>{[["Feito para","O corpo todo","A parte externa da região íntima"],["Depois do banho","Sai no enxágue","O Hydra fica e hidrata"],["No resto do dia","Não acompanha","O Fresh, para o suor"]].map(([a,b,c])=><tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
    </div></section>
    <section className="dm-offer dm-space wrap" id="rituais">
      {flower}<h2>Por onde você quer <em>começar?</em></h2>
      <p>As duas opções levam a espuma e o gel. Muda a quantidade, e a de 6 frascos tem frete grátis.</p>
      <div className="dm-offergrid">
        <img src={image("kit-refined")} loading="lazy" alt="A espuma Balance e o gel Hydra" width="640" height="640"/>
        <div>{([1,3] as const).map(n=><article key={n} className="joia">
          <h3>{n===1?"Balance + Hydra":"3 Balance + 3 Hydra"}</h3>
          <p>{n===1?"A espuma do banho e o gel de depois.":"Um no box, um na mala e um de reserva. Frete grátis."}</p>
          <div className="dm-cost"><strong>{formatPrice(offers.kit[n].priceInCents!)} <small>à vista</small></strong>
          <a className="cta" href={offers.kit[n].checkoutUrl!}>{n===1?"Quero os dois":"Quero os 6 frascos"}<ArrowRight size={17}/></a></div>
        </article>)}</div>
      </div>
      <p className="dm-single">Prefere levar só um? {routine.map(([id])=><Link key={id} to={"/"+id}>{products[id].name}</Link>)}</p>
      <p className="dm-note">Uso externo. Não trata infecção. · 7 dias depois de receber para desistir da compra · Pagamento pela Payt</p>
    </section>
    <section className="dm-care dm-space"><span className="assinatura-flor" aria-hidden="true"/><div className="wrap"><h2>O que esta linha não faz</h2><p>Não trata infecção e não substitui exame. Cheiro que mudou ou ficou forte, coceira, ardor, dor, ferida, caroço, corrimento diferente ou ressecamento que não melhora pedem consulta. Sangramento fora de hora ou depois da menopausa, também.</p></div></section>
    <section className="dm-faq dm-space wrap" id="duvidas"><div>{flower}<h2>Perguntas <em>frequentes</em></h2><Link to="/sac">Falar com o atendimento</Link></div>
      <div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div>
    </section>
    <section className="dm-close dm-space">{flower}<h2>O rosto você já resolveu. <em>Falta a região íntima.</em></h2><p>Três produtos de uso externo, para o banho e para o resto do dia.</p><a className="cta" href="#rituais">Escolher o meu kit <ArrowRight size={18}/></a></section>
  </div>
}
