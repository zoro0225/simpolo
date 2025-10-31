export interface IKeyValueData {
    key: number;
    value: string;
}

export interface IOBDLoadPointMapping {
    WHDropdownData: IKeyValueData[];                   
    TenantDropdownData: IKeyValueData[];               
    WarehouseID: number;                               
    WHCode: string;                                    
    TenantID: number;                                  
    TenantName: string;                               
    sticky_show: boolean;                              
    sticky_type: string;                               
    sticky_title: string;                              
    sticky_message: string;                               
    OBDLoadPointMappingModifiedTable: [];                             
    OBDNumber: string;                                 
    TokenNumber: string;                               
    TokenNumberDropdownData: IKeyValueData[];                                 
    TokenWiseModalVisible: boolean;                    
    ViewTokenWiseListModalTableData: [];            
    DeleteConfirmationShow: boolean;                   
    DeleteMessage: string;                              
    DeleteMessageTitle: string;                         
    OutboundID: number;  
    ModalTokenNumber : string                          
}
