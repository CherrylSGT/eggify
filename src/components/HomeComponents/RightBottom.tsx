import { Row, Typography as Ty } from "antd";
import info from "../../assets/data"

function RightBottom() {
    const data = info.content.rightColumn.bottom

    return (
        <Row className="bottom">
            <div>
                <Ty.Title level={4} style={{ margin: "unset" }}>{ data.title }</Ty.Title>
                <Ty.Text style={{ width: "80%", lineHeight: "1.4vw" }}>{ data.desc }</Ty.Text>
            </div>

            <div style={{ width: "100%", height: "78%" }}>
                <img style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: '1vw' }} src="/minimalist-food-truck-square-business-card-editor_template.jpeg" alt=""/>
            </div>
        </Row>
    )
}

export default RightBottom;