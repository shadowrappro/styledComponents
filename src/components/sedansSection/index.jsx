import { H2, MainDiv, P, Button, Img } from "../styledComponents";

function index() {
  return (
    <div>
      <MainDiv $category="sedans">
        <Img src="./sedansIcon.svg" width={10} />
        <H2 $category="sedans">SEDANS</H2>
        <P $category="sedans">
          Choose a sedan for its affordability and excellent fuel economy. Ideal
          for cruising in the city or on your next road trip.
        </P>
        <Button $category="sedans">Learn more</Button>
      </MainDiv>
    </div>
  );
}

export default index;
