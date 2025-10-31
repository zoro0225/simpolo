import { Button } from 'antd';
import ItemMaster from './../../Assets/Documents/ItemMasterFromExcel.xlsx';
import { DownloadOutlined } from '@ant-design/icons';
export const  ItemMasterExcelSampleTemplate =(props) => {
    // 
    return (
        <>
            <Button><a href={ItemMaster} download="ItemMasterExcel">{props.text} <DownloadOutlined /></a></Button>
        </>
    );
}