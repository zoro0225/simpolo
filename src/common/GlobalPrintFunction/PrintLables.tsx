declare global {
    interface Window {
        printLables(cmds:string):void;
        getPrintersListManually():void;
    }
}
export default global