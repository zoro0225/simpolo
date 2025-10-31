import { useBarcode } from 'react-barcodes';

function BarCodeComponent(props:any) {
  // 
  const { inputRef } = useBarcode({
    value: props.code,
    options: {
      height:45,
      displayValue:false
    }
  });
  
  return <img ref={inputRef} alt="Bar Code" style = {{width:'250px'}}/>;
};

export default BarCodeComponent;