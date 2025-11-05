import styled from "styled-components";

const categories = [
  // Sedans
  {
    name: "sedans",
    backgroundColor: "#E28625",
    color: "white",
    cornerRadius: "8px",
    contentDiv: "48px",
    mainDivWidth: "307px",
    mainDivRadius: "8px",
    buttonRadius: "25px",
    buttonTop: "83px",
    buttonBottom: "48px",
    titleSize: "40px",
    titleWeight: "bold",
    titleTop: "35px",
    titleBottom: "25px",
    image: "64px",
    descWidth: "212px",
    descSize: "15px",
  },
  // Suvs
  {
    name: "suvs",
    backgroundColor: "#006971",
    color: "white",
    // cornerRadius: "8px",
    contentDiv: "48px",
    mainDivWidth: "307px",
    mainDivRadius: "8px",
    buttonRadius: "25px",
    buttonTop: "83px",
    buttonBottom: "48px",
    titleSize: "40px",
    titleWeight: "bold",
    titleTop: "35px",
    titleBottom: "25px",
    image: "64px",
    descWidth: "212px",
    descSize: "15px",
  },
  // Luxury
  {
    name: "luxury",
    backgroundColor: "#004140",
    color: "white",
    cornerRadius: "8px",
    mainDivWidth: "307px",
    contentDiv: "48px",
    buttonRadius: "25px",
    buttonTop: "83px",
    buttonBottom: "48px",
    titleSize: "40px",
    titleColor: "white",
    titleWeight: "bold",
    titleTop: "35px",
    titleBottom: "25px",
    image: "64px",
    descWidth: "212px",
    descSize: "15px",
  },
];

const getCategory = (name) => categories.find((item) => item.name === name);

export const Img = styled.img`
  width: ${({ $category }) => getCategory($category)?.image || "64px"};
`;

export const P = styled.p`
  width: ${({ $category }) => getCategory($category)?.descWidth || "212px"};
  color: ${({ $category }) => getCategory($category)?.descSize || "15px"};
`;

export const MainDiv = styled.div`
  background-color: ${({ $category }) =>
    getCategory($category)?.backgroundColor || "#E28625"};
  color: ${({ $category }) => getCategory($category)?.color || "white"};

  /* Sedans border */
  border-top-left-radius: ${({ $category }) =>
    $category === "sedans" ? getCategory($category).cornerRadius : "0px"};
  border-bottom-left-radius: ${({ $category }) =>
    $category === "sedans" ? getCategory($category).cornerRadius : "0px"};
  /* Luxury border */
  border-top-right-radius: ${({ $category }) =>
    $category === "luxury" ? getCategory($category).cornerRadius : "0px"};
  border-bottom-right-radius: ${({ $category }) =>
    $category === "luxury" ? getCategory($category).cornerRadius : "0px"};

  width: ${({ $category }) => getCategory($category)?.mainDivWidth || "307px"};
  padding: ${({ $category }) => getCategory($category)?.contentDiv || "48px"};
  height: 500px;

  @media (max-width: 985px) {
    border-top-right-radius: ${({ $category }) =>
      $category === "luxury" ? "0px" : "8px"};
    border-bottom-left-radius: ${({ $category }) =>
      $category === "luxury" ? getCategory($category).cornerRadius : "0px"};

    border-top-right-radius: ${({ $category }) =>
      $category === "sedans" ? "0px" : "0px"};

    border-top-right-radius: ${({ $category }) =>
      $category === "suvs" ? getCategory($category).mainDivRadius : "0px"};
    border-bottom-right-radius: ${({ $category }) =>
      $category === "suvs" ? getCategory($category).mainDivRadius : "0px"};
  }

  @media (max-width: 650px) {
    border-top-right-radius: ${({ $category }) =>
      $category === "suvs" ? "0px" : "0px"};
    border-bottom-right-radius: ${({ $category }) =>
      $category === "suvs" ? "0px" : "0px"};

    border-top-right-radius: ${({ $category }) =>
      $category === "sedans" ? getCategory($category).cornerRadius : "0px"};

    border-bottom-right-radius: ${({ $category }) =>
      $category === "luxury" ? getCategory($category).cornerRadius : "0px"};
  }
`;

export const Button = styled.div`
  background-color: white;
  color: ${({ $category }) =>
    getCategory($category)?.backgroundColor || "black"};
  padding-left: 31px;
  padding-right: 31px;
  padding-top: 11px;
  padding-bottom: 11px;
  margin-top: ${({ $category }) => getCategory($category)?.buttonTop || "83px"};
  margin-bottom: ${({ $category }) =>
    getCategory($category)?.buttonBottom || "48px"};
  border-radius: ${({ $category }) =>
    getCategory($category)?.buttonRadius || "25px"};
  width: fit-content;
  cursor: pointer;
  border: 2px solid white;

  &:hover {
    background-color: ${({ $category }) =>
      getCategory($category)?.backgroundColor || "black"};
    color: white;
    transition: 0.5s ease;
  }
`;

export const H2 = styled.h2`
  font-size: ${({ $category }) => getCategory($category)?.titleSize || "40px"};
  color: ${({ $category }) => getCategory($category)?.titleColor || "white"};
  font-weight: ${({ $category }) =>
    getCategory($category)?.titleWeight || "bold"};
  margin-top: ${({ $category }) => getCategory($category)?.titleTop || "35px"};
  margin-bottom: ${({ $category }) =>
    getCategory($category)?.titleBottom || "25px"};
`;
