import jsPDF from 'jspdf';
import { useEffect } from 'react';
import { useBarcode } from 'react-barcodes';
import html2canvas from "html2canvas";
function Barcodedockcomponent( props:any) {
   
  // this.pdf=()=>{
  // alert("hgg")
  // }
   
  const { inputRef } = useBarcode({
    value:props.match.params.id,
    options: {
      height:45,
      displayValue:false
    }
  });
  useEffect(() => {
    data()
  });
  const data=()=>{
     
    const input:any = document.getElementById("rootElementId");
    html2canvas(input)
    .then((canvas:any) => {
        var imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF();
                pdf.addImage(imgData,'png', 50, 50, 100, 100);
                pdf.save("Dock.pdf");
                setTimeout(() => {
                    window.close()
                }, 1000)
               
               
    })
  
  }
  
  return (
  <>
  <div style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",height:"500px"}}>
  <div id='rootElementId'>
  <div>
  <img ref={inputRef} alt="Bar Code"/>
  </div>
  <div style={{textAlign:"center",fontSize:"40px"}}>
  {props.match.params.id}
  </div>
  </div>
  <button type='button' style={{display:"none"}} onClick={()=>data()}>pdf</button>
 
  </div>
  </>);
};

export default Barcodedockcomponent;