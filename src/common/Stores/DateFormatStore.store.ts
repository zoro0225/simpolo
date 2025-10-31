import { action} from "mobx";
import moment from "moment";

export class DateFormatStore {
    
    @action('DateFormat')
    DateFormat (date :any) {
        // 
        let d = new Date(date);
        if(date !== null || date !== undefined || date !== '') 
        {
            let ye = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(d);
            let mo = new Intl.DateTimeFormat('en', { month: 'short' }).format(d);
            let da = new Intl.DateTimeFormat('en', { day: '2-digit' }).format(d);
            let date1 = `${da}-${mo}-${ye}`;
            return date1;
        }
        else {
            return "";
        }
    }
    @action('DateFormat dd-mm-yyyy')
    DateStringToNum (date :any) {
        // 
        if(date !== null || date === undefined || date === "") 
        {
            let d = new Date(date);
            let ye = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(d);
            let mo = new Intl.DateTimeFormat('en', { month: '2-digit' }).format(d);
            let da = new Intl.DateTimeFormat('en', { day: '2-digit' }).format(d);
            let date1 = `${ye}-${mo}-${da}`;
            return date1;
        }
        else {
            return "";
        }
    }
    @action('DateFormat mm-dd-yyyy')
    DateStringFormat (date :any) {
        // 
        if(date !== null || date === undefined || date === "") 
        {
            let d = new Date(date);
            let ye = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(d);
            let mo = new Intl.DateTimeFormat('en', { month: '2-digit' }).format(d);
            let da = new Intl.DateTimeFormat('en', { day: '2-digit' }).format(d);
            let date1 = `${mo}-${da}-${ye}`;
            return date1;
        }
        else {
            return "";
        }
    }

    @action('DateFormat yyyy-mm-dd')
    DateStringFormatCurrentStock (date :any) {
        // 
        if(date !== null || date === undefined || date ===  "")
        {
            let dt = new Date(date);
            let yyyy = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(dt);
            let mm = new Intl.DateTimeFormat('en', { month: '2-digit' }).format(dt);
            let dd = new Intl.DateTimeFormat('en', { day: '2-digit' }).format(dt);
            let date1 = `${yyyy}-${mm}-${dd}`;
            return date1;
        }
        else {
            return "";
        }
    }

    @action(' check DateFormat dd/mm/yyyy')
    checkDateFormat (date :any) {
        // 
        if(date !== null || date === undefined || date === "") 
        {
            var valid = moment(date, 'DD/MM/YYYY',true).isValid();//true
            return valid;
        }
        else {
            return false;
        }
    }
    @action(' check DateFormat dd-mmm-yyyy used in ASN import')
    checkDateFormat1 (date :any) {
         
        if(date !== null || date === undefined || date === "") 
        {
            var valid = false;
            if(date){
            valid = moment(date, 'DD-MMM-YY',true).isValid();//true
            }
            if(valid === false && date){
                valid = moment(date, 'D-MMM-YY',true).isValid();//true
            }
            if(valid === false && date){
                valid = moment(date, 'DD-MMM-YYYY',true).isValid();//true
            }
            return valid;
        }
        else {
            return false;
        }
    }
    @action(' check DateFormat dd-mmm-yyyy used in Inbound/outbound import')
    checkDateFormat2 (date :any) {
         
        if(date !== null || date === undefined || date === "") 
        {
            var valid = false;
            // if(date){
            //     valid = moment(date, 'DD/MMM/YYYY',true).isValid();//true
            // }
            if(valid === false && date){
                valid = moment(date, 'DD-MMM-YYYY',true).isValid();//true
            }
            return valid;
        }
        else {
            return false;
        }
    }
    @action('RevertInboundDateFormat1')
    RevertInboundDateFormat1 (date :any) {
        if(date !== null || date !== undefined || date !== '') 
        {
            let date1 = moment(date).format('DD-MMM-YYYY');
            return date1 ;
        }
        else {
            return "";
        }
    }
    @action('RevertInboundDateFormat2')
    RevertInboundDateFormat2 (date :any) {
        let d = new Date(date);
        if(date !== null || date !== undefined || date !== '') 
        {
            let date2 = moment(d).format('HH:MM:SS');
            return date2 ;
        }
        else {
            return "";
        }
    }
}

export const DateFormatStoreCreation = new DateFormatStore();


