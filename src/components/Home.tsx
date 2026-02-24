import { Layout, Flex, Col } from "antd"
import styled from 'styled-components'
import { LeftMiddle, RightBottom, LeftTop, LeftBottom, RightTop } from "./HomeComponents/exportComponents.ts"
import "../styles/Home.css"

const StyledLayout = styled(Layout.Content)`
    width: 100%;
    height: 100%;
    padding: 1vw;
    margin-right: 2vw;
    
    .ant-flex {
        //height: 100vh;
        //overflow: auto;
        //scrollbar-width: none;
    }
`

function Home() {
    return (
        <StyledLayout>
            <Flex gap="middle">
                <Col className="left-column" span={18}>
                    <LeftTop />
                    <LeftMiddle />
                    <LeftBottom />
                </Col>

                <Col className="right-column" flex="auto">
                    <RightTop />
                    <RightBottom />
                </Col>
            </Flex>
        </StyledLayout>
    )
}

export default Home;