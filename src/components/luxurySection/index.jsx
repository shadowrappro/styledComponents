import { H2, MainDiv, P, Button, Img } from "../styledComponents";

function index() {
  return (
    <div>
      <MainDiv $category="luxury">
        <Img src="./luxuryIcon.svg" width={10} />
        <H2 $category="luxury">LUXURY</H2>
        <P $category="luxury">
          Cruise in the best car brands without the bloated prices. Enjoy the
          enhanced comfort of a luxury rental and arrive in style.
        </P>
        <Button $category="luxury">Learn more</Button>
      </MainDiv>
    </div>
  );
}

export default index;
