import { JSPrintManagerScriptLinks } from '../../Auth/Api/Env';


export function LoadPrintScript() {
    //   <script src="http://192.168.1.155:90/JSPrintManager.js"></script>
    //   <script src="https://cdnjs.cloudflare.com/ajax/libs/bluebird/3.3.5/bluebird.min.js"></script>
    //   <script src="https://code.jquery.com/jquery-3.2.1.slim.min.js"></script>
    // var JSPrintMngrScript = document.createElement('script');
    // JSPrintMngrScript.async = false;
    // JSPrintMngrScript.src = END_POINT_JSPrintManager;
    // var bluebirdScript = document.createElement('script');
    // bluebirdScript.async = false;
    // bluebirdScript.src = "https://cdnjs.cloudflare.com/ajax/libs/bluebird/3.3.5/bluebird.min.js";
    // var jqueryScript = document.createElement('script');
    // jqueryScript.async = false;
    // jqueryScript.src = "https://code.jquery.com/jquery-3.2.1.slim.min.js";
    // var tag = document.createElement('script');
    // tag.async = false;
    // tag.src = src;
    // var PrintFunctionScript = document.createElement('script');
    // PrintFunctionScript.async = false;
    // PrintFunctionScript.src = "http://192.168.1.155:90/PrintFunction.js";
    // var body = document.getElementsByTagName('body')[0];
    // body.appendChild(JSPrintMngrScript);
    // body.appendChild(bluebirdScript);
    // body.appendChild(jqueryScript);
    // body.appendChild(tag);
    // body.appendChild(PrintFunctionScript);
    GenerateScript(JSPrintManagerScriptLinks.JSPrintMngrScript);
    GenerateScript(JSPrintManagerScriptLinks.bluebirdScript);
    GenerateScript(JSPrintManagerScriptLinks.jqueryScript);
    GenerateScript(JSPrintManagerScriptLinks.PrintFunctionScript);

}

function GenerateScript(link: string) {
    var JSPrintMngrScript = document.createElement('script');
    JSPrintMngrScript.async = false;
    JSPrintMngrScript.src = link;
    var body = document.getElementsByTagName('body')[0];
    body.appendChild(JSPrintMngrScript);
}