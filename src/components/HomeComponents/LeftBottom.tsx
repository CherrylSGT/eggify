import { Row, Typography as Ty, Button, Table, Input, Divider } from "antd";
import styled from "styled-components";
import info from "../../assets/data"

const columns = [
    {
        title: 'Item name',
        dataIndex: 'name',
        key: 'name',
        render: (text) => (
            <>
                <StyledInput type="checkbox" />
                {text}
            </>
        )
    },
    {
        title: 'Calories',
        dataIndex: 'calories',
        key: 'calories',
        render: (text) => (
            <>{`${text}cal`}</>
        )
    },
    {
        title: 'Ingredients',
        dataIndex: 'ingredients',
        key: 'ingredients',
        render: (text) => {
            return text.map((t, idx) => idx !== text.length - 1? `${t}, ` : t)
        }
    },
    {
        title: 'Time',
        dataIndex: 'time',
        key: 'time',
        render: (text) => (
            <>{`${text}min`}</>
        )
    },
    {
        title: 'State',
        dataIndex: 'state',
        key: 'state',
        render: (text) => {
            let color = "#000";

            if (text === "In progress") {
                color = "#1AA07B"
            } else if (text === "To do") {
                color = "#0884ef"
            } else if (text === "Cancelled") {
                color = "#E20E08"
            }

            return <Ty.Text style={{ color: color }} strong>{ text }</Ty.Text>
        }
    }
]

const StyledTable = styled(Table)`
    margin-top: .5vw;
    
    .ant-table-thead > tr > th {
        background: #F0F0F0;
        padding: .2vw 1vw;
        border-top-left-radius: unset !important;
        border-top-right-radius: unset !important;
        font-weight: normal;
    }
    .ant-table-thead > tr > th:first-child {
        background: #F0F0F0;
        padding: .2vw 2vw;
        border-top-left-radius: unset !important;
        border-top-right-radius: unset !important;
    }
    
    .ant-table-tbody > tr > td {
        padding: .5vw 1vw;
    }
`

const StyledButton = styled(Button)`
    background: var(--color-light-gray);
    border-radius: 50%;
    padding: 0;
    width: 1.5vw;
    height: 1.5vw;
    margin-left: .5vw;
`

const StyledInput = styled(Input)`
    width: min-content;
    position: relative;
    left: -.5vw;
`

function LeftBottom() {
    const data = info.content.leftColumn.bottom;

    return (
        <Row className="left-column-item bottom">
            <div className="bottom-item tasks">
                <div className="title">
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <Ty.Title level={5} style={{ margin: "unset", fontWeight: "normal", fontSize: "1vw" }}>Upcoming task</Ty.Title>
                        <StyledButton>+</StyledButton>
                    </div>

                    <div>
                        <Ty.Text>All tasks {'>'}</Ty.Text>
                    </div>
                </div>

                <StyledTable columns={columns} dataSource={data.tasks} pagination={false} bordered={false} />
            </div>

            <div className="bottom-item notes">
                <div className="title">
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <Ty.Title level={5} style={{ margin: "unset", fontWeight: "normal", fontSize: "1vw" }}>Sticky Note</Ty.Title>
                        <StyledButton>+</StyledButton>
                    </div>

                    <div>
                        <StyledButton>{`<`}</StyledButton>
                        <StyledButton>{`>`}</StyledButton>
                    </div>
                </div>

                <Divider size="small" />

                {
                    data.notes.map(n => (
                        <>
                            <Ty.Text style={{ whiteSpace: 'pre-line' }}>
                                { n }
                            </Ty.Text>
                            <Divider size="small" />
                        </>
                    ))
                }
            </div>
        </Row>
    )
}

export default LeftBottom