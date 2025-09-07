import {Flex, Layout} from "antd";
import './style.scss'
import Shareholder from "./components/shareholder";


const {Content} = Layout;


function App() {
    return (
        <Flex gap="middle" wrap style={{backgroundColor: '#f5f5f5'}}>
            <div className='layout'>
                <Content className='content'>
                    <Shareholder/>
                </Content>
            </div>
        </Flex>
    )
}


export default App
