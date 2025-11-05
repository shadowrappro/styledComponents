import { H2, MainDiv, P, Button, Img } from "../styledComponents";

function index() {
  return (
    <div>
      <MainDiv $category="suvs">
        <Img src="./suvsIcon.svg" width={10} />
        <H2 $category="suvs">SUVS</H2>
        <P $category="suvs">
          Take an SUV for its spacious interior, power, and versatility. Perfect
          for your next family vacation and off-road adventures.
        </P>
        <Button $category="suvs">Learn more</Button>
      </MainDiv>
    </div>
  );
}

export default index;
