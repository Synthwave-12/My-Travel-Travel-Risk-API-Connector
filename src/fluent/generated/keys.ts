import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'c89c5c39667c41698c450635d42743d7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '354d5241933d4d38b4f8633a447d7c2c'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'fb81d8b8384949a5887c24f0a3adc24a'
                    }
                }
            }
        }
    }
}
