import { Row, Typography as Ty, Button } from "antd";
import styled from "styled-components";
import info from "../../assets/data"

const StyledTitle = styled(Ty)`
    color: #fff;
    width: 50%;
    font-weight: bold;
    font-size: 2.5vw;
    line-height: 3vw;
`

const StyledDesc = styled(Ty)`
    color: #fff;
    width: 52%;
`

const StyledButton = styled(Button)`
    width: min-content;
    border: none;
    color: var(--color-dark-green);
    font-weight: bold;
    padding: 1vw;
    font-size: .9vw;
    border-radius: .6vw;
`

function LeftTop() {
    const data = info.content.leftColumn.top

    return (
        <Row className="left-column-item top">
            <div className="container">
                <img src="/blob.svg" alt="" className="top-blob" />
                <img src="/blob.svg" alt="" className="bottom-blob" />
            </div>

            <div className="food">
                <img src="/fast-food.png" alt="" />
            </div>

            <div className="text-container">
                <StyledTitle>{ data.title }</StyledTitle>
                <StyledDesc>{ data.desc }</StyledDesc>
                <StyledButton>Get Started</StyledButton>
            </div>
        </Row>
    )
}

export default LeftTop