import { Row, Typography as Ty, Avatar, Button } from "antd";
import styled from 'styled-components'
import info from "../../assets/data.ts"
import { Timer, Calories, sizes } from "../../assets/icons.ts"

const StyledTitle = styled(Ty)`
    font-weight: normal;
    font-size: 1vw;
`

const StyledButton = styled(Button)`
    background: transparent;
    border: solid 1px var(--color-dark-green);
    border-radius: 99999px; // Pill shape
    padding: 0 .7vw;
    font-weight: bold;
    color: var(--color-dark-green);
    font-size: .9vw;
`

function LeftMiddle() {
    const data = info.content.leftColumn.middle

    const details = [
        {
            icon: <Timer size={sizes.smaller} color={`var(--color-gray)`} />,
            label: data.totalTime
        },
        {
            icon: <Calories size={sizes.smaller} color={`var(--color-gray)`} />,
            label: data.totalTime
        }
    ]
    return (
        <Row className="left-column-item middle">
            <div className="middle-item">
                <div className="title">
                    <div className="date">
                        <Ty.Text className="num" style={{ color: "var(--color-dark-green)" }}>23</Ty.Text>
                        <Ty.Text style={{ color: "var(--color-dark-green)" }}>Mon</Ty.Text>
                    </div>

                    <Ty.Title level={3} style={{ margin: "unset", fontSize: "1.7vw", color: "var(--color-dark-green)" }}>Your Meal Today</Ty.Title>
                </div>

                <div className="meal-list">
                    <ul>
                        {
                            data.meals.map(r => (
                                <li key={r}>
                                    <Ty.Text style={{ fontSize: ".8vw" }}>{ r }</Ty.Text>
                                </li>
                            ))
                        }
                    </ul>
                </div>

                <div className="details">
                    <div className="container">
                        {
                            details.map(d => (
                                <div className="detail" key={d.label}>
                                    {d.icon} {d.label}
                                </div>
                            ))
                        }
                    </div>

                    <StyledButton>Details</StyledButton>
                </div>
            </div>

            {
                data.recipes.map(r => (
                    <div className="middle-item recipe" key={r.title}>
                        <StyledTitle>{ r.title }</StyledTitle>
                        <Avatar size={120} icon={<Calories />}/>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5vw" }}>
                            <StyledButton>See recipe</StyledButton>

                            <div style={{ display: "flex", flexDirection: "column" }}>
                                <Ty.Text>{<Timer size={sizes.smaller} color={`var(--color-gray)`} />} { r.time }</Ty.Text>
                                <Ty.Text>{<Calories size={sizes.smaller} color={`var(--color-gray)`} />} { r.calories }</Ty.Text>
                            </div>
                        </div>
                    </div>
                ))
            }
        </Row>
    )
}

export default LeftMiddle