import { useBarcode } from 'react-barcodes';

function BarCodeComponentPrint(props:any) {
  // 
  const { inputRef } = useBarcode({
    value: props.code,
    options: {
      height:45,
      displayValue:false
    }
  });
  
  return <img ref={inputRef} alt="Bar Code" style = {{width:'450px'}}/>;
};

export default BarCodeComponentPrint;