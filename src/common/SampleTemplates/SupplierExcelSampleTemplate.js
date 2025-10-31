import { Button } from 'antd';
import supplierfile from './../../Assets/Documents/SupplierFile.xlsx';
import { DownloadOutlined } from '@ant-design/icons';
export const  SupplierExcelSampleTemplate =(props) => {
     
    return (
        <>
            <Button><a href={supplierfile} download="SupplierExcel">{props.text} <DownloadOutlined /></a></Button>
        </>
    );
}