import { Row, Typography as Ty, Divider, Table, Button, Input } from "antd";
import styled from "styled-components";
import { Cart, sizes } from "../../assets/icons.ts"
import info from "../../assets/data.ts";

const columns = [
    {
        title: '',
        dataIndex: 'img',
        key: 'img',
        render: (text) => (
            <div className="cell-container">
                <StyledInput type="checkbox" />
                <div className="list-img">
                    <img src={text} alt="" />
                </div>
            </div>
        ),
        width: "20%"
    },
    {
        title: '',
        dataIndex: 'name',
        key: 'name',
        width: "45%",
    },
    {
        title: '',
        dataIndex: 'desc',
        key: 'desc',
        width: "20%",
        render: (text) => (
            <Ty.Text style={{ textAlign: "end" }}>{ text }</Ty.Text>
        )
    }
]

const StyledTable = styled(Table)`
    margin-bottom: -3vw;
    
    .ant-table-thead > tr > th {
        display: none;
    }
    
    .ant-table-tbody > tr > td {
        padding: .5vw 0;
    }
    
    .ant-table-tbody > tr > td:first-child {
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .ant-table-tbody > tr > td:last-child {
        text-align: right;
        padding-right: 1vw;
    }
    
    .cell-container {
        .list-img {
            width: 2.3vw;
            height: 1.7vw;
            margin-left: 0.7vw;
        }
        
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: .3vw;
        }
    }
`

const StyledInput = styled(Input)`
    width: min-content;
    position: absolute;
    left: 0;
    top: 37%
`

const StyledButton = styled(Button)`
    background: var(--color-dark-green);
    color: #fff;
    font-size: .9vw;
    font-weight: bold;
    padding: 1.2vw 0;
    border-radius: 1vw;
`

const StyledDivider = styled(Divider)`
    margin-block: 0;
`

function RightTop() {
    const data = info.content.rightColumn.top.shoppingList

    console.log(data)
    return (
        <Row className="top">
            <div>
                <div className="container">
                    <div style={{ display: "flex", alignItems: "center", gap: ".5vw" }}>
                        <Cart size={sizes.small} />
                        <Ty.Text style={{ fontSize: "1vw" }}>Shopping list</Ty.Text>
                    </div>

                    <div>See all {'>'}</div>
                </div>

                <StyledDivider size="small" />

                <StyledTable columns={columns} dataSource={data} pagination={false} />
            </div>

            <StyledButton>Shop now</StyledButton>
        </Row>
    )
}

export default RightTop;