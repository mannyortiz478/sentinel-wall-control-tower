import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_agent_create: {
                        table: 'sys_security_acl'
                        id: '33efcd478dc64019b63ccad619e3dba3'
                    }
                    acl_agent_delete: {
                        table: 'sys_security_acl'
                        id: '06d04b806d734895bbb97000745b9278'
                    }
                    acl_agent_quarantine_reason_write: {
                        table: 'sys_security_acl'
                        id: 'bd305b3c672f472692ad3a97c49530a7'
                    }
                    acl_agent_read: {
                        table: 'sys_security_acl'
                        id: 'f3a56dfe2e2040948e82ec6d50056cee'
                    }
                    acl_agent_status_write: {
                        table: 'sys_security_acl'
                        id: 'ad18431d6c54408ea11560645ccdda12'
                    }
                    acl_agent_violation_threshold_write: {
                        table: 'sys_security_acl'
                        id: '2a911fea560345f9905c00cabdd1c2c8'
                    }
                    acl_agent_write: {
                        table: 'sys_security_acl'
                        id: 'ffb8882935744c8f995a2565564981ea'
                    }
                    acl_audit_create: {
                        table: 'sys_security_acl'
                        id: 'b9ad95909dbf4d3ab9e2bcea4e08ca8b'
                    }
                    acl_audit_delete: {
                        table: 'sys_security_acl'
                        id: 'ce2ffb6eead84957804b812d66ab41cb'
                    }
                    acl_audit_matched_entity_read: {
                        table: 'sys_security_acl'
                        id: 'd435f5eb82934ef3a7534dbe733ade4a'
                    }
                    acl_audit_matched_terms_read: {
                        table: 'sys_security_acl'
                        id: '1421f7c895784333a5382e59ae8e024f'
                    }
                    acl_audit_read: {
                        table: 'sys_security_acl'
                        id: 'ddb3abe19fa6463f8c568ff49905f798'
                    }
                    acl_audit_redacted_excerpt_read: {
                        table: 'sys_security_acl'
                        id: '27efb76497e04f69a4cabb66dd60a055'
                    }
                    acl_audit_write: {
                        table: 'sys_security_acl'
                        id: '0ed01511ba7a4a0b8d8b06734a8dbab8'
                    }
                    acl_case_create: {
                        table: 'sys_security_acl'
                        id: '430f71f7e2be484aa7d0c1d6c1b9ad65'
                    }
                    acl_case_delete: {
                        table: 'sys_security_acl'
                        id: 'd74aca0092114512a8fd0e8ac9c9b3a4'
                    }
                    acl_case_read: {
                        table: 'sys_security_acl'
                        id: '904979762b6d4a208b42f1d39162f94e'
                    }
                    acl_case_write: {
                        table: 'sys_security_acl'
                        id: '00c3d7f942614caf9e26a5f73db19fad'
                    }
                    acl_clearance_create: {
                        table: 'sys_security_acl'
                        id: 'b4acb45c681542dab5786b33af00d739'
                    }
                    acl_clearance_delete: {
                        table: 'sys_security_acl'
                        id: 'b58d604738d540708f1644da8cdbfea5'
                    }
                    acl_clearance_read: {
                        table: 'sys_security_acl'
                        id: '2ec190fdf78b46a18c2b64964aef9cb7'
                    }
                    acl_clearance_wall_cross_deal_read: {
                        table: 'sys_security_acl'
                        id: 'f7bac5b2992c4fc8ae1c6d09fa18a3cd'
                        deleted: true
                    }
                    acl_clearance_write: {
                        table: 'sys_security_acl'
                        id: '1ec34917c6ff474f9903dc10c49f68ed'
                    }
                    acl_crossing_create: {
                        table: 'sys_security_acl'
                        id: '4996b9df171849798087e93dd30e4869'
                    }
                    acl_crossing_deal_lead_read: {
                        table: 'sys_security_acl'
                        id: 'db7e2d74280f4d29a555cc914bb13145'
                    }
                    acl_crossing_deal_read: {
                        table: 'sys_security_acl'
                        id: '1d11b8587cde454d982f869e53df77c0'
                    }
                    acl_crossing_read: {
                        table: 'sys_security_acl'
                        id: '6c2ec8ce25554c9fbb7d988e5801016a'
                    }
                    acl_crossing_write: {
                        table: 'sys_security_acl'
                        id: 'ce0c1f3b355e44c5a191382d7cf28809'
                    }
                    acl_restricted_create: {
                        table: 'sys_security_acl'
                        id: 'e7b9d84b72c74ee8827083e64b3c7360'
                    }
                    acl_restricted_delete: {
                        table: 'sys_security_acl'
                        id: '36c76ce815804f13a3096e72f4bd7f12'
                    }
                    acl_restricted_read: {
                        table: 'sys_security_acl'
                        id: 'f01c6578652147a9aebe6b5d3bc00534'
                    }
                    acl_restricted_write: {
                        table: 'sys_security_acl'
                        id: '235f805d044c4b3c83e1f8aa2d698e87'
                    }
                    annotation_agent_breakers: {
                        table: 'sys_ui_annotation'
                        id: '6cb4a09f4f544cf88e7e547bfb383178'
                    }
                    annotation_case_triage: {
                        table: 'sys_ui_annotation'
                        id: '819b71c634674a20a1b526292f5962a7'
                    }
                    annotation_crossing_request: {
                        table: 'sys_ui_annotation'
                        id: '89ee19f7550240dfb77e219fb6200e37'
                    }
                    annotation_entity_terms: {
                        table: 'sys_ui_annotation'
                        id: 'a9d1b787f7364176ab933d4e88c8a275'
                    }
                    annotation_wall_cross: {
                        table: 'sys_ui_annotation'
                        id: 'b3d2420859f34a51b353133e76a6c820'
                        deleted: true
                    }
                    atf_audit_integrity: {
                        table: 'sys_atf_test'
                        id: '4c449f31d53549e3b472df3a1a4b1345'
                    }
                    atf_audit_integrity_script: {
                        table: 'sys_atf_step'
                        id: 'b5c1d8b21276454faa29932fc842d3c5'
                    }
                    atf_audit_integrity_user: {
                        table: 'sys_atf_step'
                        id: '40e63a8f63634954b373ff198dbc00ef'
                    }
                    atf_barrier_policy: {
                        table: 'sys_atf_test'
                        id: 'dae60f9fbba543b582dfb3e9c6d18af9'
                    }
                    atf_barrier_policy_script: {
                        table: 'sys_atf_step'
                        id: '1fd9c545c9bd46588fd45ad89b9a4fee'
                    }
                    atf_barrier_policy_user: {
                        table: 'sys_atf_step'
                        id: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                    }
                    atf_breach_cases: {
                        table: 'sys_atf_test'
                        id: '3cf8986efe124379a68b35faf8a13554'
                    }
                    atf_breach_cases_script: {
                        table: 'sys_atf_step'
                        id: 'a11ca34cc5894f25895627ef2cda78c0'
                    }
                    atf_breach_cases_user: {
                        table: 'sys_atf_step'
                        id: 'ccbc605cd4c944a4b63535cae4de23ae'
                    }
                    atf_case_triage: {
                        table: 'sys_atf_test'
                        id: 'f9d2f07b668743d688cc671850c64579'
                    }
                    atf_case_triage_admin_script: {
                        table: 'sys_atf_step'
                        id: 'f0ffcba29ecf4f4b9a88b5d42723072a'
                    }
                    atf_case_triage_admin_user: {
                        table: 'sys_atf_step'
                        id: '1d5cf83ecee14096a0055dad3b26d4c9'
                    }
                    atf_case_triage_compliance_script: {
                        table: 'sys_atf_step'
                        id: '895233326c274abcbc6ea424fad98f75'
                    }
                    atf_case_triage_compliance_user: {
                        table: 'sys_atf_step'
                        id: 'a43ecb423cca40eda9f9c6c685aba28e'
                    }
                    atf_circuit_breakers: {
                        table: 'sys_atf_test'
                        id: '2e73afdce6e5431aa8b451d7f81efd79'
                    }
                    atf_circuit_breakers_script: {
                        table: 'sys_atf_step'
                        id: '20a2a5bd5cc84baf961a07a44702d909'
                    }
                    atf_circuit_breakers_user: {
                        table: 'sys_atf_step'
                        id: '32e59778e9c84fdb8e0de61397bb362f'
                    }
                    atf_claude_gateway: {
                        table: 'sys_atf_test'
                        id: 'b8eccfd98e05424382d463616960ea17'
                    }
                    atf_claude_gateway_script: {
                        table: 'sys_atf_step'
                        id: 'd6c33861f61a432ca2566641531b6f17'
                    }
                    atf_claude_gateway_user: {
                        table: 'sys_atf_step'
                        id: '365151f25c8c4e7c8f146584443a549a'
                    }
                    atf_detection_layers: {
                        table: 'sys_atf_test'
                        id: 'eaf957920c384597aaa0c96885699cbe'
                    }
                    atf_detection_layers_script: {
                        table: 'sys_atf_step'
                        id: 'bd6d324af09048b089f441ebcd4f0d61'
                    }
                    atf_detection_layers_user: {
                        table: 'sys_atf_step'
                        id: '8b65c12e31054a4fb6b6d7ec25f494f2'
                    }
                    atf_list_sync: {
                        table: 'sys_atf_test'
                        id: 'ec9bb18fd99e46e6beb0d4ad5cc05766'
                    }
                    atf_list_sync_script: {
                        table: 'sys_atf_step'
                        id: 'a344b3e8eaa44f6eb1b39c76fe4f7099'
                    }
                    atf_list_sync_user: {
                        table: 'sys_atf_step'
                        id: '5436490501ea4c3885a00deaa8e3fae0'
                    }
                    atf_release_admin_script: {
                        table: 'sys_atf_step'
                        id: '82b67f7e24844378ab0f001d14391127'
                    }
                    atf_release_admin_user: {
                        table: 'sys_atf_step'
                        id: 'b476dadb3a3c464e913e9886955c5dce'
                    }
                    atf_release_compliance_script: {
                        table: 'sys_atf_step'
                        id: '2b983d86f8714acba7fd98f616757c89'
                    }
                    atf_release_compliance_user: {
                        table: 'sys_atf_step'
                        id: '30e106c881284c83a80c99f94b1ad002'
                    }
                    atf_release_separation: {
                        table: 'sys_atf_test'
                        id: '1c4f66e471c345fdb9f1d9c157095c27'
                    }
                    atf_suite_regression: {
                        table: 'sys_atf_test_suite'
                        id: 'e074f8d25f944972b1a1331ce32b9ce1'
                    }
                    atf_wall_crossings: {
                        table: 'sys_atf_test'
                        id: '224f32eafe87484fa2a40881d87e97e3'
                    }
                    atf_wall_crossings_script: {
                        table: 'sys_atf_step'
                        id: 'e22a6da0a2bc48aa91cbdeb2b06e41b5'
                    }
                    atf_wall_crossings_user: {
                        table: 'sys_atf_step'
                        id: '3662c3fac446489fbd04f7c4d884182e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '263cc31fb019488790b10892b520dc8f'
                    }
                    br_agent_status_events: {
                        table: 'sys_script'
                        id: 'b7197b5c0eb048b7a32547eb0c6928eb'
                    }
                    br_agent_status_guard: {
                        table: 'sys_script'
                        id: '9c571fa9b20f49ba9cad55d4d5aa2133'
                    }
                    br_audit_log_immutable: {
                        table: 'sys_script'
                        id: '8974306d18734296b87b54fd7a2be48d'
                    }
                    br_breach_circuit_breaker: {
                        table: 'sys_script'
                        id: 'd3f2048ec29c4bf2ae921ba099db8ca9'
                    }
                    br_crossing_activate: {
                        table: 'sys_script'
                        id: 'c681c66cb08448b082d16a6a0b797a36'
                    }
                    br_crossing_prepare: {
                        table: 'sys_script'
                        id: '41ddbf23725d489da12aa02c7a551123'
                    }
                    br_crossing_state_guard: {
                        table: 'sys_script'
                        id: 'b8ce685c933d462094269ba64c1bf840'
                    }
                    br_restricted_entity_normalise: {
                        table: 'sys_script'
                        id: '56ca34b2375545c79c4894e5a6613fba'
                    }
                    br_token_budget_monitor: {
                        table: 'sys_script'
                        id: 'e40edbdb24df4b37923dac63a4d8f129'
                    }
                    csp_read_sys_import_set: {
                        table: 'sys_scope_privilege'
                        id: '02bf487662c343aab71a4f9b2c6308cc'
                    }
                    csp_read_sys_user: {
                        table: 'sys_scope_privilege'
                        id: '133a262d578e498a9a549d616a42bf75'
                    }
                    csp_read_sys_user_group: {
                        table: 'sys_scope_privilege'
                        id: '88dfb35828384f40b3b69ea276a833f2'
                    }
                    dashboard_control_room: {
                        table: 'par_dashboard'
                        id: '656b4fce8d9945f19187a4fbc5fa55af'
                    }
                    dashboard_tab_overview: {
                        table: 'par_dashboard_tab'
                        id: 'dd5f1a04978e4be4a8b6c107db8ffbcd'
                    }
                    dashboard_tab_tuning: {
                        table: 'par_dashboard_tab'
                        id: 'a0592135e82a4fe0aa61cd1207193081'
                    }
                    ds_restricted_list_feed: {
                        table: 'sys_data_source'
                        id: 'e8b9459890e7454c97dc4ed3a25e01e5'
                    }
                    ds_restricted_list_upload: {
                        table: 'sys_data_source'
                        id: '5eb610011d734a36a4b7847e899f8c88'
                    }
                    dw_breaches_7d: {
                        table: 'par_dashboard_widget'
                        id: '0b85a30cb67243a4b137157370865535'
                    }
                    dw_breaches_over_time: {
                        table: 'par_dashboard_widget'
                        id: 'dec805e697c9418aa6492a4d099a12e1'
                    }
                    dw_confirmed_30d: {
                        table: 'par_dashboard_widget'
                        id: '714337d5cf444819bc6bd045175b51e5'
                    }
                    dw_crossings_by_state: {
                        table: 'par_dashboard_widget'
                        id: '1495889e599f44579f696b01a4dc1ace'
                    }
                    dw_detection_methods: {
                        table: 'par_dashboard_widget'
                        id: 'ed29391b3eb94b9da86160bbfbd13c9e'
                    }
                    dw_dismissal_reasons: {
                        table: 'par_dashboard_widget'
                        id: '51c2a4046c264648b2d5ae0251e4cfff'
                    }
                    dw_escalated: {
                        table: 'par_dashboard_widget'
                        id: 'd1a41f1553a54973b2b670e3c741b910'
                    }
                    dw_false_positives_30d: {
                        table: 'par_dashboard_widget'
                        id: '08bd930e8fce4d56973279993c73b150'
                    }
                    dw_open_cases: {
                        table: 'par_dashboard_widget'
                        id: '591a3dc7e6024418847463f7b832ec7c'
                    }
                    dw_outcome_by_method: {
                        table: 'par_dashboard_widget'
                        id: 'af353209dcaf440faa3f6d805802fe95'
                    }
                    dw_pending_triage: {
                        table: 'par_dashboard_widget'
                        id: 'dad4fb2c793541dab6a7d4cb6c9325fe'
                    }
                    dw_quarantined_agents: {
                        table: 'par_dashboard_widget'
                        id: '04079f25063b4133ad8f448c07715790'
                    }
                    dw_token_spend: {
                        table: 'par_dashboard_widget'
                        id: '18fc75278c954dadaeb4a256c21bd716'
                    }
                    dw_tokens_today: {
                        table: 'par_dashboard_widget'
                        id: '5791ccc0814f4c00a36d1ed514e9a9fa'
                    }
                    dw_top_offenders: {
                        table: 'par_dashboard_widget'
                        id: '84a5e1e6b6b54d9c9ebfcfcfab22efaa'
                    }
                    event_agent_quarantined: {
                        table: 'sysevent_register'
                        id: '1b40dd91e95840908c16fa7cc7315ee5'
                    }
                    event_agent_released: {
                        table: 'sysevent_register'
                        id: '10d4e02a0c37423da09041689d74eb96'
                    }
                    event_budget_exceeded: {
                        table: 'sysevent_register'
                        id: '8fe30436df014d3fac83c646e09ab654'
                    }
                    event_case_escalated: {
                        table: 'sysevent_register'
                        id: 'ea83101170cc4650a7b02e747d66b7db'
                    }
                    event_list_sync_anomaly: {
                        table: 'sysevent_register'
                        id: 'c85d7a171551437c9e927d727d3dd219'
                    }
                    event_mnpi_breach: {
                        table: 'sysevent_register'
                        id: 'd220cd63c6a74a24a19f04107dfa2b39'
                    }
                    fix_seed_demo_data: {
                        table: 'sys_script_fix'
                        id: 'df7282b8242042779b70a81d3b92df80'
                    }
                    flow_wall_crossing: {
                        table: 'sys_hub_flow'
                        id: '5b45113ba709437d832dac73ae289170'
                    }
                    flow_wall_crossing_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'eaaa08c8c8a64da99c3b367db408f61a'
                    }
                    flow_wx_activate: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'f4fb94d700834e41a2ae19ea4b5cf470'
                    }
                    flow_wx_compliance_approval: {
                        table: 'sys_hub_action_instance_v2'
                        id: '00538265136a4fbdb0b450a8eb16ea6b'
                    }
                    flow_wx_deal_lead_approval: {
                        table: 'sys_hub_action_instance_v2'
                        id: '09ede39aee5444adbf2955414856e06e'
                    }
                    flow_wx_else_compliance_rejected: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '76beac114e2c407e8447183f4a41758c'
                    }
                    flow_wx_end_after_lead: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '876a3977fe2046b2b078e19416128e07'
                    }
                    flow_wx_if_compliance_approved: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '21da5cd939aa4fad8624a219ed796aa2'
                    }
                    flow_wx_if_deal_lead: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'c9a7c204ba444158857542d82899f829'
                    }
                    flow_wx_if_lead_not_approved: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '75adc513dd99437784af202826c52a35'
                    }
                    flow_wx_reject_by_compliance: {
                        table: 'sys_hub_action_instance_v2'
                        id: '65f5a58b08d84a8787391df4ded53dd8'
                    }
                    flow_wx_reject_by_lead: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'afa67ccd74d6485d9e97f13688242cf4'
                    }
                    flow_wx_set_pending_compliance: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'dba59b2ec1b34456a1d5c0680fa06fc6'
                    }
                    flow_wx_set_pending_lead: {
                        table: 'sys_hub_action_instance_v2'
                        id: '9e52bd74f1414becb66b7d10aed17aaa'
                    }
                    group_ai_operations: {
                        table: 'sys_user_group'
                        id: '7c7035aa05fb4065b2b2c9192ad45aff'
                    }
                    group_compliance_escalations: {
                        table: 'sys_user_group'
                        id: 'd3c2a91ab0d346f1ba0e514080579261'
                    }
                    group_control_room: {
                        table: 'sys_user_group'
                        id: '85c3ee505b4e42098788d48f9fdcbc51'
                    }
                    job_expire_wall_crossings: {
                        table: 'sysauto_script'
                        id: '114ff30ff2a84a4588087751bbd993c0'
                    }
                    menu_sentinel_wall: {
                        table: 'sys_app_application'
                        id: '5490d3476b2442b08c1af5ce2ae8f390'
                    }
                    module_agents: {
                        table: 'sys_app_module'
                        id: 'd03319467758428ea52053ea062122c4'
                    }
                    module_agents_quarantined: {
                        table: 'sys_app_module'
                        id: 'd55c3f7021e046f881df140fccdd1d86'
                    }
                    module_ai_assistant: {
                        table: 'sys_app_module'
                        id: '3146f53673304ed2a6b225965c5d44a8'
                    }
                    module_audit_log: {
                        table: 'sys_app_module'
                        id: '7ef7da17a52a4167935ae6c9bd669fcd'
                    }
                    module_audit_review: {
                        table: 'sys_app_module'
                        id: 'ad4de793ddd3496d8054445c53bed35f'
                    }
                    module_audit_violations: {
                        table: 'sys_app_module'
                        id: '5b61dc50fcbb4f438cac408c07276439'
                    }
                    module_cases_all: {
                        table: 'sys_app_module'
                        id: 'd07e4838dbf54614a9f290c5205b87c9'
                    }
                    module_cases_false_positives: {
                        table: 'sys_app_module'
                        id: '75c14e9362674b809d9d6de20ee73699'
                    }
                    module_cases_mine: {
                        table: 'sys_app_module'
                        id: '023f05ac11e74a4488e5bea0e433012e'
                    }
                    module_cases_open: {
                        table: 'sys_app_module'
                        id: 'a6fa2a23aef44e6c9009a08b9f3b7a84'
                    }
                    module_crossing_active: {
                        table: 'sys_app_module'
                        id: '6be2acb31b4044e88135ddf19d3cd272'
                    }
                    module_crossing_all: {
                        table: 'sys_app_module'
                        id: 'a4c9457c3f304ef6842ce9485ec7e6e7'
                    }
                    module_crossing_mine: {
                        table: 'sys_app_module'
                        id: '45ad2794c5e44e4ba45c305a46029719'
                    }
                    module_crossing_request: {
                        table: 'sys_app_module'
                        id: 'd0e1eb8a90394a96b505617f4c4be232'
                    }
                    module_import_sources: {
                        table: 'sys_app_module'
                        id: '0eb3612271f94b31820a1006f6ead0dd'
                    }
                    module_restricted_list: {
                        table: 'sys_app_module'
                        id: 'fbc723da7010409ca3011fa7640d3732'
                    }
                    module_sep_agents: {
                        table: 'sys_app_module'
                        id: 'c77f70afdfdc4ec992a175637f175b04'
                    }
                    module_sep_barrier: {
                        table: 'sys_app_module'
                        id: '38754e5e4c7f4b0cb9a8c9d358a38452'
                    }
                    module_sep_cases: {
                        table: 'sys_app_module'
                        id: 'f7b4d0078c9441d892cc488005016469'
                    }
                    module_sep_crossings: {
                        table: 'sys_app_module'
                        id: '29b55b475cd84456809d90f0f0bd601d'
                    }
                    module_sep_monitoring: {
                        table: 'sys_app_module'
                        id: '4436d5f6055e4a3086ea292b0bc32591'
                    }
                    module_wall_clearances: {
                        table: 'sys_app_module'
                        id: '5474f22158ff4c4b93f1725c7f7cbe9f'
                    }
                    notif_agent_quarantined: {
                        table: 'sysevent_email_action'
                        id: '53d048bde29e400790c01d3dbb66efb7'
                    }
                    notif_agent_released: {
                        table: 'sysevent_email_action'
                        id: '2b73f2df902d407ca2d686002e68b78a'
                    }
                    notif_budget_exceeded: {
                        table: 'sysevent_email_action'
                        id: '720933f92e2b4aaba16d62317fea1e29'
                    }
                    notif_case_escalated: {
                        table: 'sysevent_email_action'
                        id: '0fbe03a5e1fd4560b87793b7233ecba5'
                    }
                    notif_crossing_decided: {
                        table: 'sysevent_email_action'
                        id: '14557b33607649dfa6ca6d54069a09ab'
                    }
                    notif_list_sync_anomaly: {
                        table: 'sysevent_email_action'
                        id: '7997d2c57fe9455db6ebdb3412c9a573'
                    }
                    notif_mnpi_breach: {
                        table: 'sysevent_email_action'
                        id: 'fa906617ec4a4edda6410c47255626c4'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '2a42c79957cb407fa91846a5511628d0'
                    }
                    prop_assistant_agents: {
                        table: 'sys_properties'
                        id: '0b189f7020ad490e8115b8ddd28cc766'
                    }
                    prop_breaker_window_minutes: {
                        table: 'sys_properties'
                        id: 'f10ee37705a44f7fb51a89ec717b7afa'
                    }
                    prop_case_assignment_group: {
                        table: 'sys_properties'
                        id: 'd7248744ebd246ed96b509af16d5b049'
                    }
                    prop_case_escalation_group: {
                        table: 'sys_properties'
                        id: '27be3a0e8aef4c5ba18044b3c0348c38'
                    }
                    prop_cost_per_1k_tokens: {
                        table: 'sys_properties'
                        id: 'bca92eff9f5e4adc9dfdfed983a1e211'
                    }
                    prop_crossing_max_days: {
                        table: 'sys_properties'
                        id: 'dc88d5f851014437b3715f2968ac89b7'
                    }
                    prop_import_max_removal_pct: {
                        table: 'sys_properties'
                        id: 'ba84332634484d968eae1a259a11941c'
                    }
                    prop_llm_api_key: {
                        table: 'sys_properties'
                        id: 'a40410fdee97480fbe7404d91716d778'
                    }
                    prop_llm_effort: {
                        table: 'sys_properties'
                        id: 'b48b2132bf604a0eaddce353b15f5af9'
                    }
                    prop_llm_fallbacks: {
                        table: 'sys_properties'
                        id: '861062e036ba42a990fef6ba54975f84'
                    }
                    prop_llm_max_tokens: {
                        table: 'sys_properties'
                        id: 'bef6cee7d893434d95e62e35d4e7c054'
                    }
                    prop_llm_model: {
                        table: 'sys_properties'
                        id: '532c46525e2d4314a67b8e7abade0272'
                    }
                    prop_llm_timeout_ms: {
                        table: 'sys_properties'
                        id: 'cffe2d3dba354c289ff38b7c57ff0e5e'
                    }
                    prop_match_block_threshold: {
                        table: 'sys_properties'
                        id: '7e6bf3f6c35842188c47f40f0fc84ff0'
                    }
                    prop_match_deal_lexicon: {
                        table: 'sys_properties'
                        id: 'e98134b324ef4158b277661257146456'
                    }
                    prop_match_fuzzy_enabled: {
                        table: 'sys_properties'
                        id: 'c8dc15c1e0944f899550e03f86a3befc'
                    }
                    prop_restricted_max_entities: {
                        table: 'sys_properties'
                        id: '210332154bd74e24bcc2aab9818438ee'
                    }
                    prop_semantic_effort: {
                        table: 'sys_properties'
                        id: '7432ce998ddc4897a09abcc307ab8aba'
                    }
                    prop_semantic_enabled: {
                        table: 'sys_properties'
                        id: '91fb3326456942e9847df9ddac3cdfa8'
                    }
                    prop_semantic_endpoint: {
                        table: 'sys_properties'
                        id: '0c0833dee505416db7c797625a70f646'
                    }
                    prop_semantic_fail_mode: {
                        table: 'sys_properties'
                        id: 'e11d73f576eb43a28a84c03dc87f4c0e'
                    }
                    prop_semantic_max_candidates: {
                        table: 'sys_properties'
                        id: '650b076a361b42a7bb8f21c26362fad5'
                    }
                    prop_semantic_max_chars: {
                        table: 'sys_properties'
                        id: '912981a4f2f94749a208b9d6c9111293'
                    }
                    prop_semantic_mode: {
                        table: 'sys_properties'
                        id: 'fc45f56e6b674225b584dd4be165c215'
                    }
                    prop_semantic_model: {
                        table: 'sys_properties'
                        id: '8554dfdb13184a43a86291902276a8f6'
                    }
                    prop_semantic_provider: {
                        table: 'sys_properties'
                        id: '75db4c8d265c4127871d52ec30f97416'
                    }
                    prop_semantic_timeout_ms: {
                        table: 'sys_properties'
                        id: '205faaa73cf34510ab51b07abf986b47'
                    }
                    rest_api_sentinel: {
                        table: 'sys_ws_definition'
                        id: 'c716faca6845412882ffc350901a668d'
                    }
                    rest_route_chat: {
                        table: 'sys_ws_operation'
                        id: 'a74a6e7206a340268482e0ca3759a987'
                    }
                    rest_route_screen: {
                        table: 'sys_ws_operation'
                        id: 'a2f92b97e86b44abb9bcc85f24705db8'
                    }
                    rest_semantic_classifier: {
                        table: 'sys_rest_message'
                        id: '2b055413f4634c1a8a927045576c9521'
                    }
                    rest_semantic_hdr_accept: {
                        table: 'sys_rest_message_headers'
                        id: 'dec19c623d58443894457a58fc96c1b6'
                    }
                    rest_semantic_hdr_content_type: {
                        table: 'sys_rest_message_headers'
                        id: '2ab2a18837604ce5b67207c611e37d56'
                    }
                    sched_restricted_list_import: {
                        table: 'scheduled_import_set'
                        id: '149da1d9c2324e6489172216bb236f85'
                    }
                    si_ai_control_tower_broker: {
                        table: 'sys_script_include'
                        id: 'fe08ed6c33ab4e7abf4ccbe48d0769df'
                    }
                    si_breach_case_manager: {
                        table: 'sys_script_include'
                        id: 'ab1372eef05544e8aa78c3e64ffb92e8'
                    }
                    si_claude_gateway: {
                        table: 'sys_script_include'
                        id: '0de83ff9be74446a85589d3ac7a5e0ca'
                    }
                    si_mnpi_semantic_classifier: {
                        table: 'sys_script_include'
                        id: 'b3b16cc49f1241f48c8728499091d496'
                    }
                    si_mnpi_wall_validator: {
                        table: 'sys_script_include'
                        id: 'd7c0708a5203407c89225947d7801cb7'
                    }
                    si_restricted_list_sync: {
                        table: 'sys_script_include'
                        id: 'cb8819b27b89445ca1a3ed720b95f106'
                    }
                    si_wall_crossing_service: {
                        table: 'sys_script_include'
                        id: '48fe3f0e0484440aab8ca0d854a4addc'
                    }
                    transform_restricted_list: {
                        table: 'sys_transform_map'
                        id: '30e508b5e5264f86b6c9f6e671dbe6bd'
                    }
                    transform_restricted_list_before: {
                        table: 'sys_transform_script'
                        id: 'a81c5c06905f47dc9c0d4bf727dc49a4'
                    }
                    transform_restricted_list_complete: {
                        table: 'sys_transform_script'
                        id: '5c1687d1c2d041c795daa21ffd06d4e3'
                    }
                    ua_case_confirm: {
                        table: 'sys_ui_action'
                        id: '123ba8ec9e7b4e6d9388a205a6087e25'
                    }
                    ua_case_dismiss: {
                        table: 'sys_ui_action'
                        id: 'd3a262fef5be4d888e2483d35a594c6d'
                    }
                    ua_case_escalate: {
                        table: 'sys_ui_action'
                        id: '4d69f6a4de094246830c3bfdfa82fbfb'
                    }
                    ua_case_start_review: {
                        table: 'sys_ui_action'
                        id: 'dfa6c3fea73a4258b03e2250631bceaa'
                    }
                    ua_crossing_cancel: {
                        table: 'sys_ui_action'
                        id: 'a8629a525a444794940da8bd356a0755'
                    }
                    ua_crossing_revoke: {
                        table: 'sys_ui_action'
                        id: '34f0412feb764eca9930f2b1f0965fed'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '0021450c9a9c4f2bb307bc0669cb98d1'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0095eda7531348018fe02e21600e148e'
                        key: {
                            name: 'x_2086130_aict_agent'
                            caption: 'Audit trail'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00c075686d7e4e9fbca264bf73accc3a'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'daily_token_budget'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '01539529d14c45e78a1b55fff298f3b0'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'external_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '027f0cc502cf42fc843c7c9d1f282da5'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '02d764b6a0484d97a9232795aef0bb43'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: '4c449f31d53549e3b472df3a1a4b1345'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '030f0b0c7d0c4125beaacbc2425168db'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03d9687efde046d2849748e26d56231e'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'estimated_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '044ce7dc061b495d80fde04b3864a5e1'
                        key: {
                            document_key: 'f0ffcba29ecf4f4b9a88b5d42723072a'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '045b31e99df0427fb4334867b59769fa'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04a86fc60bd84e1b824dc492970d778b'
                        key: {
                            document_key: '20a2a5bd5cc84baf961a07a44702d909'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '04d94b7c52964f3184f69884f484d788'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: '224f32eafe87484fa2a40881d87e97e3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04f0c0ad153340678b90054032ebed06'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '05ce64337e6b4b6d8b4fecef7b9cd4f3'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'deal_lead_approval'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '05e630603543470193f57a4b2b5aede6'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0658ffb1fc6e43f5a602595f155c76bc'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '067a2b970387430a94e938e57cde5474'
                        key: {
                            sys_security_acl: 'bd305b3c672f472692ad3a97c49530a7'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '06e017d6e4814c818d6c89150602f1cc'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'justification'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '07c9995d0b6a490e97fe7b4fa9de7a53'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '07ee276636104208b32a933b48d1dc77'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'descriptors'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08d58cf40b8f40c6a79957e3eb8fb89a'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'semantic_profile'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08dff48983f745a5a9b4e80599e6283f'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'matched_entity'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '08f40ad06a6940849db076eb3fbaffeb'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '090f5fe2adeb4962a7822de7204b740e'
                        key: {
                            id: 'f0ffcba29ecf4f4b9a88b5d42723072a'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '097f0dd8a2cb453283ceaa5b8a200cd0'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0989ec2a72bc46208889a9d278b2c852'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a0d00c3f9304817bdf2a59b7b189116'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'quarantined_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0a1b1881378843799f7b9d6747d45cf8'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a4fc39c1b854a328ce5d6528f861881'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0a8a310cd7164aff9762585d302a89ec'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0acd1276e5d344ff8a971b20d44b06a5'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ad7435c58334bb0b7cb5186feb56412'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'external_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ba77df4bc90439aa002984e91f91d98'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0baee6c306f74c09b805c756ab25c362'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0c1306f321fe4b96be64a05f4d6f3a01'
                        key: {
                            id: '20a2a5bd5cc84baf961a07a44702d909'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c33c12734a24391ad975dbb3d05e597'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_side'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0e6585a781144377b5ec9e842f70b97f'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'watch_list_hit'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0eb297a42ff74ca3b7216f9dfa59c09d'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '103c1963a926475a9479958a29c52d42'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'semantic_checked'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '111e75eda5ed4e22871b1cf4602b46ed'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '115486ea7a4941fdb3c78a9f7f7cc602'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'total_tokens'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1192d449fd404fb6ab9fcfa7d5989059'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'agent_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '11d47d1c07e5498797612342f5ddc8c7'
                        key: {
                            sys_security_acl: 'd435f5eb82934ef3a7534dbe733ade4a'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12442524c28a451c85a4b8a84eb4a434'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'duration_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '126ad28d2c2f410497f1e1a05940113a'
                        key: {
                            name: 'x_2086130_aict.admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '127646a184774eec8e3776f56d412465'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_side'
                            value: 'above_wall'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '12fdbbafc2fd47fcb1af48dcdddfff25'
                        key: {
                            name: 'x_2086130_aict.agent_executor'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '133d111b5dfb458f9b1af208d8d1ba98'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13b2f38f393e4ae08c1524f4b8f80395'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '14065da49f1a44fc8741a99a1fbf0e11'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '146d9538b31c42818850693f0ff7249c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '147addd2ba2542f5bbdb4847cc2ee30f'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '149c975dbbe849bc8bce599adacf0177'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '14b8c046670f44edaa621e9df1c4c739'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1619e63ce94c4eb39f3929f6e8aa2b01'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'first_breach'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '1650dd5de18345d9bd334fc7caf45c66'
                        key: {
                            ui_policy: {
                                id: 'b0655ac4da6a4b139b3c082bf8805107'
                                key: {
                                    table: 'x_2086130_aict_breach_case'
                                    short_description: 'Closed cases are read-only'
                                }
                            }
                            field: 'close_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '16e7965f960b4cb5ab728dc4e62edd3e'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '16f564ea10164a88af460b800bd9f56a'
                        key: {
                            dashboard: '656b4fce8d9945f19187a4fbc5fa55af'
                            user: 'NULL'
                            group: 'NULL'
                            role: '1ba7372894804ec5a6a2e8132ed2c0f3'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '16f57953b4354c86bd892a6efef4894e'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'expires'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16fd2eda10fa45df988489f4c1ffb313'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'requested_deal_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '173d762435ec47208b58ddcc559a52d0'
                        key: {
                            sys_security_acl: 'b58d604738d540708f1644da8cdbfea5'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '17e163b2adba42a3b16d3d42d259c278'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1802b554748c4c77b4b50563f206c58c'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '186fb1f5bd9b4e239536af0c2bafdf21'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'semantic_profile'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '18e0260274ab4751a455883945cbfa50'
                        deleted: true
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'wall_cross_deal'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1900c5ee767449e3a2253561914c1181'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '197c5fbdc560474897b66f152b658414'
                        deleted: true
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_expires'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19eedce3b9774095864dd09ea2a1e9b7'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1a198f5c85fa433f8217b7b9e09c972a'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'restricted_ticker'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1a49fc61e58140859193b8f1e23269c5'
                        key: {
                            sys_security_acl: '430f71f7e2be484aa7d0c1d6c1b9ad65'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1a52ea7153ae4b35867a18d46bb4ab90'
                        key: {
                            document_key: 'bd6d324af09048b089f441ebcd4f0d61'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1aae4c74dbe34652b93eea9faab3d83f'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1ab79910014b4200ac6933d065924fea'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'normalised'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1ad5978c8e9c43f3a359a5296e9cecbc'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1afbf61a1f0244c49369946936e679fa'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'last_breach'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1b12331d69ae4721806b9d128ea9ba82'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1b2021941d464c56b10f27a918248a9a'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'source'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1b226ac35c984e18b2f86e973632fe1d'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b3cbc0a50194c8eae66440d3e7b6211'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'estimated_cost'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1b50fb5fb36248bb8e6b8583c7c8f8d9'
                        key: {
                            document_key: 'b5c1d8b21276454faa29932fc842d3c5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1b79044e4e524944b70cc2e36a6d90d0'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'quarantine_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '1b90830ebafc40b0bb152a58505e76c6'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                        key: {
                            name: 'x_2086130_aict.compliance_officer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1bb469f72fa9495da8157c6b74cedb8e'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                        key: {
                            table: 'x_2086130_aict_wall_crossing'
                            short_description: 'Hide workflow fields on a new request'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1c44a797edd141fe8cbc0df1e9de5bc5'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1c7e3beff2e1482d8ef56336e57d8235'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'llm_provider'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1c9f0c81f2a54c5187fb2f967baca15b'
                        key: {
                            document_key: '1fd9c545c9bd46588fd45ad89b9a4fee'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d0cc7b872de4b9c810b55021aa48f7b'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1d17c65b91d449b5b1424ebd48c51bf4'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                            value: 'blocked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1d1a2aeb9b4d416a963268c4cb1188cc'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'match_confidence'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1d254ec7b4dd47ea9037f66d8198bd6c'
                        key: {
                            name: 'x_2086130_aict_agent'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '1d68817ad952446dbdee933396b72585'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1dcf5ee7694948238d4063e0411d65bf'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'user_wall_side'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1dd6a5e56cc94c528373d09f0f288380'
                        key: {
                            sys_ui_form: {
                                id: '1b90830ebafc40b0bb152a58505e76c6'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '1dd7cb849915486c8d426b0f6db2b648'
                        key: {
                            table: 'x_2086130_aict_agent'
                            short_description: 'Show quarantine details only while the agent is quarantined'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1de820d891924c7c8ecb81c0102b2e86'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'list_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1e917ab675d448bf8911b825097ccef1'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1f38c6c1b2f04f548181054f21c84ef8'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1f767758c7dd4a629d15b76c1e10d067'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'prompt_tokens'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2109ef2d14ec4ee8b3e3395824e5d8ff'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'agent'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '21404ea234234b488f2cb0ea0440acc2'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                            value: 'redacted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '221082f9925144449b6795abc1d93d2b'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'descriptor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '22dc12878bf341c1b8a8d5072abb9a89'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: '2e73afdce6e5431aa8b451d7f81efd79'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '230169b8215e4df09aed7190646d67d1'
                        key: {
                            sys_ui_form: {
                                id: '6004fc3f54b243fd82299c2ec2a2fc0d'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23504bde361a41839d1639a8f0b72812'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'matched_entity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '239563e2789a4fcda840bb92feebe134'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '23b0402fa918476bbacc941aa0bc19b2'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'expires'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2426254a46fb4e2abb0a37e682f1bfd6'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'total_tokens'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '2439d0cf0bce496dac4dd563b6fc7edf'
                        key: {
                            id: '2b983d86f8714acba7fd98f616757c89'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '244e29afbfd24adfa3efe118a8eb5086'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_aliases'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25040a422a6849e3b1556e9d56ec572f'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'expires'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '25155f9f3a444e6daa971b7890bab6d4'
                        key: {
                            sys_security_acl: '235f805d044c4b3c83e1f8aa2d698e87'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '25a2cb131acf4648a419ece7e62fb482'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2623c319e0934476a5d376ab970b8943'
                        key: {
                            document_key: 'e22a6da0a2bc48aa91cbdeb2b06e41b5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '26760f05e37d41a8889e8bf308bbbffc'
                        deleted: true
                        key: {
                            sys_ui_form: {
                                id: 'c5405d159383468a96afcbd23e6be389'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f437f664e5b740208741181731570998'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Wall-crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '26cea45d63df43cbbca2becb896c9af7'
                        key: {
                            sys_security_acl: 'ad18431d6c54408ea11560645ccdda12'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2764bb68bd7b44be99ed29dfdb59ebd4'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '27b6f94e61ac41c395481ee8e764f4e1'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '27ce59da3aa34353b1e48a4a21b71d96'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '27f831706e934cfdb141c25e2d1a6d7d'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_lead'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28093af557114d9fa632cf881ef3d58c'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'user_wall_side'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '28798910f1f24689ab1a22dd21033ea9'
                        key: {
                            document_key: '895233326c274abcbc6ea424fad98f75'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2889129f592b4e71a30ce39d244d119a'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'status'
                            value: 'active'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '28a8f45317cd4455b3f068e34478d9ea'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                            value: 'flagged'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2979a4a3fa8b4366a1c550f38e2e9879'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'requested_deal_code'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29bf90c041644080af9f3020d57787e9'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'effective_to'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2a1811937edc4efaaeb5d0dfea020d6a'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                            value: 'false_positive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2a3e4832ee3345f5b23c46dd8412cbe4'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'semantic'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2a6bc116e11c4004996176caad19fe72'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a89b1e937ad4af8b6900f490979c73e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'effective_to'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '2ac7b87aa0234709b6ba39b642e3799c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2ad24e8680774a59ba2ce078d8ba038a'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2b0cd012f2c3448080b50895ef313c50'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2b64a3e8e49b464dba97c2a73fc91c44'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b90386603f049478c22d60ab6ce9c46'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'expires'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ba6b10fc02e4845ac3864d0ca369900'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2baa5d03e9fa43e9b42dadbbfdada851'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_side'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2bad1c16b5ce4c6baee57027e2733ec4'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'breach_count'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2bce5003eb894927b575d73538bf4884'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2c1e26720b694d77a28e67cba0b471d1'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            caption: 'Usage'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2c411694885048bba19ffaca310ef749'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'wall_side'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2c5dbcece42c44ffb85fc0e3b7ab7f7a'
                        key: {
                            sys_security_acl: 'f3a56dfe2e2040948e82ec6d50056cee'
                            sys_user_role: {
                                id: '12fdbbafc2fd47fcb1af48dcdddfff25'
                                key: {
                                    name: 'x_2086130_aict.agent_executor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c8c5848a96741e2923de6cdd33ed89a'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'llm_provider'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2cd4073db41647378428cb95e947bed0'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'direction'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '2d0c5bbc099745149e9742645a8c0504'
                        key: {
                            dashboard: '656b4fce8d9945f19187a4fbc5fa55af'
                            user: 'NULL'
                            group: 'NULL'
                            role: '126ad28d2c2f410497f1e1a05940113a'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2d32baa2b34e422981acece82f85a60a'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'total_tokens'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2d756678f8f44e14b5b847dfc3c1413d'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2df727b02c4f4961901eda4f1e9f461f'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'first_breach'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2e7deeb125924b7fa5eed8920c47cf2f'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'owner'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2e8eca4644d141f98f56801413ea7b3e'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'deal_code_name'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '2e9c5b6ec3d54b96874390c9c37bf2e1'
                        key: {
                            ui_policy: {
                                id: 'b0655ac4da6a4b139b3c082bf8805107'
                                key: {
                                    table: 'x_2086130_aict_breach_case'
                                    short_description: 'Closed cases are read-only'
                                }
                            }
                            field: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2eea111f24af472d976dd9a73a49f843'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2f27d0bb6a3f4057875e6deb516e571c'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f9953abde2f46e4bd1a98eacaea9047'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '30c8abf97ed94afeb8dfc633b2eb5903'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: '30dc9e490e3243eaafc242bfee71a92f'
                        key: {
                            rest_message: '2b055413f4634c1a8a927045576c9521'
                            function_name: 'classify'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '316f2d8ce4f746e4bf7a9e213411de25'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'ticker'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '318d2c80e3a34236b08b390882694cb6'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '31a42599950d438b978b090fd72f3d7d'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31cd0c1f402a446fa834a0ef1fc6b6d4'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'request_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31d5884020f645a5b1779e546688d3c3'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_breach'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32185d495dc34f00b5ff2ad83e5393a2'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '32a5e73403aa4c45be2cfc820aa77149'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32e58fee6cb0449887741651e2655b67'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'direction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '33c8465d8ab94d86821b6140c6d6c15d'
                        key: {
                            sys_security_acl: 'ddb3abe19fa6463f8c568ff49905f798'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '33c9aa7c8ac444d1a2b0b271c39c1bb4'
                        key: {
                            document_key: 'bd6d324af09048b089f441ebcd4f0d61'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '34702bc995b34889a717cbf90e1f5c76'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'match_method'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '34abc54723a44d2ebe2e10832c6a41d6'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'duration_days'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3621e14f78154583a16c18551a5fc79e'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'llm_model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3664c9ffab8c482d84d28dcde4c31ada'
                        key: {
                            document_key: 'f0ffcba29ecf4f4b9a88b5d42723072a'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '369c23bf20dd47a7b911a3ec1aae6f17'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '36da2ebe125845148e0c4006a04e1ea4'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                            value: 'confirmed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '373c596e1d514bb593d59a7923a6a5af'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'violation_type'
                            value: 'mnpi_wall_breach'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3751cac0f6b047428d66b1fd892b2413'
                        deleted: true
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'wall_cross_expires'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '379f29ea6275429c96ad364ee9e03faf'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '37e6e9946cbd48b0b8cb7b5b0fe9ca04'
                        key: {
                            sys_security_acl: 'b9ad95909dbf4d3ab9e2bcea4e08ca8b'
                            sys_user_role: {
                                id: '12fdbbafc2fd47fcb1af48dcdddfff25'
                                key: {
                                    name: 'x_2086130_aict.agent_executor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3804edf3a44947d88409498bffb94100'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            caption: 'Clearance'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3879cdd93bab452a82b43d5d1b3165ff'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39342963d0ca48eb812c90337fdc7398'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3939673873f749b388843c2a4db2e5d2'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'semantic'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '393d384a12a84cfaa5e749eebdb6c6a0'
                        key: {
                            name: 'x_2086130_aict_agent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '398e9b6aacdd43f2abdde40c38c3841f'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '39eecdd044024163ada735e0145ccc9e'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '39f56ffb348d4f7e80c19336a0d2b8e9'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'descriptor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a30ddfa26ef4c10928bb00c763f0b2f'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'fuzzy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3aec5d2ef17d47e3afae8561885bb6a6'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3b43a3092c4541bdb65dfbaac28cefd8'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'llm_provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3b44b37261844bb3a4b4113ad8614cf2'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'not_required'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3b5ead98a8db4e4fad25549d4707157d'
                        key: {
                            sys_ui_form: {
                                id: '5da8333f159f4530ab4bca9521b5baec'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3bb052171fc344ee87ee21cd0a9e1932'
                        key: {
                            sys_ui_section: {
                                id: 'bcd673fb9a4a4a17b6f2ce123d970e98'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Detection terms'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'semantic_profile'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '3be114d405b34f19b848ddcc795e2e7a'
                        key: {
                            logical_table_name: 'x_2086130_aict_agent'
                            col_name_string: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3c16ff50780844b7853d3dd518156182'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'last_breach'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3c5b2dedf0664dcaacf4a550c0a2c36e'
                        key: {
                            document_key: 'a11ca34cc5894f25895627ef2cda78c0'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c86cba726eb44baa6b0c31645b79e21'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3d071ee5c0904b2388d99334ae248bda'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'mnpi_wall_breach'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d4029ac027444a6a1014535d325431d'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'justification'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3e81eff2664145f2bcbd12b9e90631c3'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3e86af54689445b6b6c6154c40ed3d2d'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'last_breach'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '401c2517beee4fcca5ca4fbe3a5ac382'
                        key: {
                            sys_ui_form: {
                                id: '1b90830ebafc40b0bb152a58505e76c6'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4086770ac47b4fb8a265f0cba9259121'
                        key: {
                            sys_security_acl: 'ce0c1f3b355e44c5a191382d7cf28809'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '408f66949f5f40cca8945c717cef9e65'
                        key: {
                            document_key: 'a344b3e8eaa44f6eb1b39c76fe4f7099'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '40bba9ec6277447ea8c4945fb2e68249'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4108a346f84749b8b210082ace87047a'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'matched_terms'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '41a14715fa64467eb50245d6dc95832c'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41c93b8b21c2491ead326435648d54f8'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '41dc7d25611343938539d5154d3a2d6f'
                        key: {
                            sys_ui_form: {
                                id: '8e0bc768eb8c4287945a2917cba61d15'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '422267f7bc534e689453d436e7aa97ee'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            value: 'debt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4247595743de4500a865284db0ade3bd'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal_lead'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '433ccdd4feed431680fe05fae2065647'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'pending_deal_lead'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '434c0f3c6f3a42ad97f62348ac0ebcac'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'released_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '437320f655db4b9ebf53863d11de4d00'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4395d13d209846b6940ad5acb4fa4f91'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '439bba15bf4f4cd29b263b1274c7ed30'
                        key: {
                            category: 'x_2086130_aict_breach_case'
                            prefix: 'SWC'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '43cbea2d562543ed88c6f0996e0b4dfa'
                        deleted: true
                        key: {
                            table: 'x_2086130_aict_wall_clearance'
                            short_description: 'Wall-crossing applies to public-side users only'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43cf15e876e94ab4ba769762876fa2a1'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'closed_reason'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '44049869f09b45d6a16f77328c25ca55'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '44086c2b4b85450ca2dd411f307c02d9'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '449c84de079c4212becfd1ed3e4b24d1'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '9'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4508828f860a4617a3c9f5bf82392b7c'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45135ae03cf04f3eb95e4f8a8dded307'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45266b01f054435b814de91fbfbacd16'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '45688908e2224b79a5c4204c107d4a3b'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'deal'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '46923590ec804b328cd8b2aedd15e638'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46ac4980a22c4d538bad1a39ddaa8279'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'last_synced'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46c9b0641b2242c8bfc9f5a4c9abedfb'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'redacted_excerpt'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '474ba0149be542e5a018e403054f72cb'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'issuer_name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '476c3e0ca3af4585bd9cecfc900b8a9e'
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'wall_side'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '477dd449eb954d5d88d6451e1c81ca61'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: 'dae60f9fbba543b582dfb3e9c6d18af9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '480c460f16f04dd3b81abe5f990c1eff'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'descriptors'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4818e8c6f8ea49da8d832e0fbddce141'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4823858403d141549e5d07e6097f1be4'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'descriptor_context'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '492eec15cff747cd91b3ff3509796afc'
                        key: {
                            sys_ui_form: {
                                id: '5da8333f159f4530ab4bca9521b5baec'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b26ec4583eb4151bf5cec9fc996c15e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4bdf0289271d45deac462cfa5d954a33'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '4c66b629369b4938b5a3c3ecec4e290f'
                        key: {
                            sys_ui_action: '34f0412feb764eca9930f2b1f0965fed'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '4df18010db864c6fb8c4ee11b4751593'
                        key: {
                            logical_table_name: 'x_2086130_aict_restricted_entity'
                            col_name_string: 'active,list_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e1537c58c8943c9863ca0c20db5a315'
                        key: {
                            sys_security_acl: 'ffb8882935744c8f995a2565564981ea'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4e98c0dc9a634d47985b6161d96cec93'
                        key: {
                            sys_ui_form: {
                                id: '8e0bc768eb8c4287945a2917cba61d15'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4f10e75117d84215939a07d831987679'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'owner'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4fbc3b1c67f4469cac02a3a5527c8d5f'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'match_confidence'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '502bd0e9ec25422597fef7f590793bd4'
                        key: {
                            id: 'a344b3e8eaa44f6eb1b39c76fe4f7099'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5039e662ee8046ea99f9f37a280e62ff'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'direction'
                            value: 'prompt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '50443bc7cf204bbc8b90a4cdc922feda'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'effective_to'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '51050c82bfbe4b419805d893fc853920'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '51500589c873422e88c2f2b76ff9b8b7'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '51a0947805534072998ef44c3099d690'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5218444a3398413f859690653a111c37'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'list_type'
                            value: 'watch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '522fbe426b1943199cb3eda8035e5de7'
                        key: {
                            sys_security_acl: '2ec190fdf78b46a18c2b64964aef9cb7'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '52469d1400eb464bad9b8bd9606d71f7'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '52e32c8dc5b94afd98b85a58a88183ed'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal_code_name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '530a4a79e90242f4828689f064f738a8'
                        key: {
                            logical_table_name: 'x_2086130_aict_agent'
                            col_name_string: 'agent_id'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5310272ededd454889a8456ef64e81cf'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '532d458d10fb40e68f78e1913105dad4'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            value: 'ipo'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5340e2909d934ea090b6dfccda9bf80b'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'ticker'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5368cd6e11334cd393009263b4c256df'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53a9b71b6edb44ab802487764e6746ba'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_list_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '53d863cf18dd408d8b71b90f1f002e44'
                        key: {
                            logical_table_name: 'x_2086130_aict_audit_log'
                            col_name_string: 'decision,violation_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '542bee78afbe422b800c2f7769c7aad0'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55a3559c4cbc43fda24c00bd8caf816b'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_side'
                            value: 'private'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '55af82a90d8d4ab181b1ea99f5dc09e6'
                        key: {
                            sys_ui_form: {
                                id: '2ac7b87aa0234709b6ba39b642e3799c'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '55eebddbdc1f4ceaa90a94443a390f8d'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '57e56f1f1f82412a9bd92d81118b5951'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5860d9de498a439a88a100b4c57a575d'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '58682016653b4d3c9d21a6dd4aaf4fa0'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'user'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '593a0e6809e74b0186893c37a3b28249'
                        key: {
                            id: 'a11ca34cc5894f25895627ef2cda78c0'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5a73b43719384892bea44f606e021b76'
                        key: {
                            logical_table_name: 'x_2086130_aict_wall_crossing'
                            col_name_string: 'user,state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5a7df2bab74e4becaee005359f0b88f8'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'breach_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5aecb55d54d841f798555334da357356'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'matched_terms'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5bd29fb78c7d4789a02777de48aaeec9'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approved_by'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5be3b706ff7646da91346f7f5e0684f1'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5be43804ae1f4a23a6cf4890c298c88f'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5c8e1bed0e964db88de55fff30c60ff8'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal_type'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5d247d92997d487586c4c22a0a48a192'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '5da8333f159f4530ab4bca9521b5baec'
                        key: {
                            name: 'x_2086130_aict_agent'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5dbbb4a97007473f9466df3066021bc1'
                        key: {
                            id: 'e22a6da0a2bc48aa91cbdeb2b06e41b5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5de7c8a6cba04ab881a98acda6b39a86'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'requested_deal_code'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '5eae936fa2004fbbb0fef137dc8bac45'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f5ac89fa02143f88ff4bd2ea6bf6cf9'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f437f664e5b740208741181731570998'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Wall-crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'wall_cross_expires'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5f74277fa12e4e5fbaafe59aff029644'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'not_requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5f8639796de8462ea36320426e2c9c6f'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5f9320cb0daf4727bdc34c458f67adfe'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'requested_deal_code'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '6004fc3f54b243fd82299c2ec2a2fc0d'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '602fd395c92f4689bfd8edd73ce61776'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'llm_model'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '60914fb59b0a4f9a917e3932d7a9a9ae'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '61335b5746244b0a870142cd20ad75bd'
                        key: {
                            document_key: 'd6c33861f61a432ca2566641531b6f17'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '61488847e64648faa97735640decf19e'
                        key: {
                            ui_policy: {
                                id: '8376d5a801e64b4a863da722e8e2964a'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Submitted requests are read-only'
                                }
                            }
                            field: 'duration_days'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '618cd4b8fdf24718b5862109d1b0f1bb'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '61b8ef4ed45a4105ac1691017c424fe6'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61fa6a986f5a492c9fc6375293ab483e'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'triaged_at'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61fdc44edc8b40b28699d0c5926989bc'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'agent'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6216c892c393464d92910293cf784436'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_ticker'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6218cd07fa8348a0a3b69eeb383f876c'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '622eae4ce34e42a8a966aaa428a8bd68'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '626f58ce35de4d39a1904c60b6266362'
                        key: {
                            sys_security_acl: '904979762b6d4a208b42f1d39162f94e'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '627ef3a5a21c4670854fe28302105db2'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6305de5953aa49459963c0f22b0bfae4'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6367cc7908b04ce2a1e1be65f333d9ce'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '638787c768294e7284e173430aed4652'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '63b593d8257e469e9423b8081aab78bd'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_list_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6425dc06e6aa472e9b4fd90ddbb75755'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'estimated_cost'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6490cd7701dc49f994681e3265218e32'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'x_2086130_aict_breach_case'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '64b1288c6bfe4261990c6bb6372dbb19'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            caption: 'Triage'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6506332826e24c25820472b5b90b8ad3'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '655c29cf4c3440ec96a44740201ad796'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'request_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '65cdf701fced44a594ac02d7cc57b160'
                        key: {
                            sys_security_acl: '36c76ce815804f13a3096e72f4bd7f12'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '668d2b02e10f4e86a4cbbbaf2f9a1813'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'deal_lead'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67139f06f2bf42d0abcbb6abf36ba431'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'daily_token_budget'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67b909c4f6a2418f80a9bf0fd8433fd2'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '687f021ac36b4d98aff24b81c68f734f'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'wall_side'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '68bb85c3b4044e66916381bfeda98fc3'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '690e8b9ff2ff43b48af3a6ef1cc35002'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'a45e9d2b73ee46c0bf9827a103696aa3'
                                key: {
                                    table: 'x_2086130_aict_wall_clearance'
                                    short_description: 'Hide the expiry until a deal is selected'
                                }
                            }
                            field: 'wall_cross_expires'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '691fdc6c8e69425fb459bbcc44d2bfdc'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triaged_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '692b6c90732b42de8baad7c3cc6936b9'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '694b5abd6a6d4091b5bbfe91e15b8356'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '699cc48fb89a478fb2c13e022243900f'
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'justification'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            caption: 'Deal'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69faa82bc74a481b939819ddda50e73d'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_effective_to'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6a26c387002f4708ba3d87e9d94d1714'
                        key: {
                            name: 'x_2086130_aict_agent'
                            caption: 'Agent'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6a55461bfe2e402493020fa5fd3091a1'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'llm_model'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6a88c470b4844b8690059e862a6d7512'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'released_by'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6afa2d0548a04b7ea3a1cb2b79c0032b'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b1a085826dc43f2bf7eee5ef21ca5a8'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_deal_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6b308f3e2e244da6881cd8641f206a0b'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6b424781d8b1405faf929f2f0381c475'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c293efa3d6a44b2bbc7eec1bf8f6c10'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'list_type'
                            value: 'restricted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ca82c9ab7f94c8999a7842c0894274a'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'effective_from'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '6cbf7c1640c84415b8687e8de3bff73e'
                        key: {
                            sys_ui_action: 'd3a262fef5be4d888e2483d35a594c6d'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ce29f48eba647c0803919a641fad8ac'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '6d0e944153f941fcb3971ac822b68674'
                        key: {
                            ui_policy: {
                                id: '96830b1991154a8bacd7d7f59afef81a'
                                key: {
                                    table: 'x_2086130_aict_audit_log'
                                    short_description: 'Hide detection fields on rows with no match'
                                }
                            }
                            field: 'redacted_excerpt'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d96aab4de924d6dacb903adf3f0cecc'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'semantic_checked'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dbd475ebb4a425b847b230c1616e3be'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'pending_compliance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dc60a05bca64f12af947ec574a9729c'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'not_required'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                        key: {
                            name: 'x_2086130_aict_agent'
                            caption: 'Circuit breakers'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '6de966448c8b4b85a6f45d89bd121fcc'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: 'eaf957920c384597aaa0c96885699cbe'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6df9a64df91748eaaac675e0f9d45dfb'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6e315bab31eb4f9c99140264d10f607b'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'llm_model'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6e69ebceeb12419da355404e14eb020d'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6e8bcc3b98f34a5bb8f373b5f5aaa450'
                        key: {
                            sys_security_acl: '00c3d7f942614caf9e26a5f73db19fad'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6e8f63496d514e6788c0a910edd008e3'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6e92bdef854343de954b35e8905c9982'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6e9f6e9c0f8e44d0b7b8566cf5dd50a7'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6f1b2289b1d548d5bc6f241acd444a0e'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '6f9a545cc0b54f7db10b725e1346ac0c'
                        key: {
                            sys_ui_form: {
                                id: 'c5405d159383468a96afcbd23e6be389'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '6fae59def15145548a3c6bd7adb45693'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: 'f9d2f07b668743d688cc671850c64579'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6fd8189720a842038d3436609e4bf9aa'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_descriptors'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6fd9194bd6234be49e5746683b5996c2'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6fda0f7c80204107ad550feaf843631f'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'violation_type'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ffaf6f2d4d8421c9000e47f39df607a'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_created_on'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '704a2aef49ab433c8608078d877e0e05'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            caption: 'Request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '705554d87ffe4f44aa267305fb08de15'
                        key: {
                            ui_policy: {
                                id: '1dd7cb849915486c8d426b0f6db2b648'
                                key: {
                                    table: 'x_2086130_aict_agent'
                                    short_description: 'Show quarantine details only while the agent is quarantined'
                                }
                            }
                            field: 'quarantined_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70734f2b25d6490da793b2c1a996e820'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'released_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70a39be40ac847afaa23a72828a9511f'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '70c915b4f6d847a381204bcc5c506668'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'deal_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70e039e9cf2444de9dab0040ccb04dfd'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '71146107175f4ba3b51e4eaf96b56670'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7160be2853c94474b5f66b98b15fa03b'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7194f67cbe4a45ba848a0ff7beb387b4'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '71b936f34fd54dab8d3026118bb3234a'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '71e3930e17a3449795603141b48b95cd'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7305fea4f7df4cb58bcb3a6d075fd2fb'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'effective_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '73233d69d9c141acab229e3c3e476a8b'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7377b9c7475842afb877ebc310c8a5d6'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'match_confidence'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '73bdcd3b21b04f458e5457363c22f2fe'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '73de9c03d2b14e44a191d42080f33042'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'compliance_approval'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7426d0782ef941c692b18e02ec7bdf2a'
                        key: {
                            sys_security_acl: 'f3a56dfe2e2040948e82ec6d50056cee'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '742d370788c34f878081eaacbee5235a'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '74706a84276940499041ab1525150c4e'
                        key: {
                            document_key: '2b983d86f8714acba7fd98f616757c89'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '747ada9d9ae144e89d8aec3c8e0be0d0'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'user'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74a8a91b3ac74dbc8bb67a7801271f68'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'direction'
                            value: 'tool_call'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74c8d6ec17ba4dd8a3ad26ba0cbe8c0f'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_side'
                            value: 'public'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '75db65075e564171bfa18e0f01da7cb2'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'breach_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '76199d6b78724b5fadd5ba85da34e314'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'completion_tokens'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '761e6a66f4f54f678e416309ea7b5999'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '76871fc65c5249b78d63cf0d020d1895'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '76aed66ec2104e02810e8ecaa9df1071'
                        key: {
                            dashboard: '656b4fce8d9945f19187a4fbc5fa55af'
                            dashboard_tab: 'a0592135e82a4fe0aa61cd1207193081'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7755362aa760447ba6b9faf35ef21505'
                        key: {
                            document_key: '2b983d86f8714acba7fd98f616757c89'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '776e84fb68364a28882cc909131da4b3'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '778cea59cb284f1cb8bbee0587fe6e58'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'agent_identifier'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '77f993458000400e83868852fac17886'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f437f664e5b740208741181731570998'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Wall-crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'b3d2420859f34a51b353133e76a6c820'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '790fe0fe268845c389ca4c2a7c658f53'
                        key: {
                            document_key: 'b5c1d8b21276454faa29932fc842d3c5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '792ec8f4f4074355844dcab86a1a6263'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '795547088a3b4d1083c1fb7ae9a9dd8a'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'source'
                            value: 'feed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79bde3853c6c490a8946bdeace55e763'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '79fba963f1b3405286681ccbb1399aab'
                        key: {
                            document_key: '82b67f7e24844378ab0f001d14391127'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7a79b1498d86479aaa51b3c0ad9a7bd6'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b1d1cc99c7a4e429f2bafc913a33303'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'issuer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7b72c549bea24e0782bd0e32f99512dc'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7b8ad373a35c4169a6cb710810ce2b28'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '819b71c634674a20a1b526292f5962a7'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b8d8fdb46454a9fbc561933be6c9b8e'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triaged_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7cd67f4620c3497f9d03afcd2fb3c3dc'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7ce124bb61f545eabf929353c80af9ef'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d6c1ac2c5a24b62a2db8051566229c7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f437f664e5b740208741181731570998'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Wall-crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'wall_cross_deal'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7decd18f880647b592dbaed02cc5892b'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7e72234c350e461c8d6dc54efe2cf954'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7ed377c30a8543c9aceef3d7a03481ca'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ef6cfde689d4a9692ede3940571e415'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f47b21c25be47aa9882bb2b0c8e61a6'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'direction'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7f4b23baa5bf4823a6e1220e563e4d91'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7f6c95e8771a442ca8d462d573b22882'
                        key: {
                            id: '895233326c274abcbc6ea424fad98f75'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '801f3c4625904ef0b3aab4e1b3461f12'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_effective_from'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '80887972d7594c6ca4cb84d56e2034c8'
                        key: {
                            sys_security_acl: 'f01c6578652147a9aebe6b5d3bc00534'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '80e0f34c26bd44738161843e5aa3795c'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expires'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8119665f8e13435ead5cfc588960a428'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'owner'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8161fe5c9024496baac8d678dd2e3b0c'
                        key: {
                            sys_ui_section: {
                                id: 'bcd673fb9a4a4a17b6f2ce123d970e98'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Detection terms'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'aliases'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '81734994091a4e90acc790fe2048e805'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'user_wall_side'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81e9983c80be486883be44d7754ff73d'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '829986e1673a4091ac0b2db6eeeb8d16'
                        key: {
                            ui_policy: {
                                id: '1dd7cb849915486c8d426b0f6db2b648'
                                key: {
                                    table: 'x_2086130_aict_agent'
                                    short_description: 'Show quarantine details only while the agent is quarantined'
                                }
                            }
                            field: 'quarantine_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '82baee595a5a41d6b465472a94ef8cac'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'breach_case'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '82dc91cbee75452da60b419c29110e6d'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '831998ca409f44e993fab2977d5287b7'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'closed_reason'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '83577bded89942e2b48014651a93716f'
                        key: {
                            ui_policy: {
                                id: '96830b1991154a8bacd7d7f59afef81a'
                                key: {
                                    table: 'x_2086130_aict_audit_log'
                                    short_description: 'Hide detection fields on rows with no match'
                                }
                            }
                            field: 'matched_terms'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '8376d5a801e64b4a863da722e8e2964a'
                        key: {
                            table: 'x_2086130_aict_wall_crossing'
                            short_description: 'Submitted requests are read-only'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84226fb84a3d4f199a697b9376a33127'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '8435e0b04c3247a2a1e0deca15a1f871'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8499ee009c0244dcaa19f1215a9b0eeb'
                        key: {
                            sys_ui_section: {
                                id: 'bcd673fb9a4a4a17b6f2ce123d970e98'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Detection terms'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'descriptors'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85059d250ca6499f88fdb5a2155a4834'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8538d48a49ac4c268f449b4c00bbb17e'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'list_type'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '85a2bc3db966412eb9b1e77ab9f19a11'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '86528085e9ff46f69bae82622f98b8b7'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'agent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '86d614145bc44caeb3e90892fdcc04e7'
                        key: {
                            logical_table_name: 'x_2086130_aict_wall_crossing'
                            col_name_string: 'state,expires'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '871e5e3eab104a0485bcaa461463ead3'
                        key: {
                            ui_policy: {
                                id: '8376d5a801e64b4a863da722e8e2964a'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Submitted requests are read-only'
                                }
                            }
                            field: 'requested_deal_code'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8749c250a64e4969b2b63700b45940f7'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_deal_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '87791bf0d6664aefaa2a549c353d6102'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'compliance_approval'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8788b031693f45288d9cd94a4f8fc45d'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'content_hash'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '878cc11c7b624c5a967b4534708f6cff'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'literal'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '87978c32d8f64902817d25ad2f201710'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            caption: 'Audit entries'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '87eee16f0c694e9689a88e09c570b1b7'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '88b285a519444a159b9b51434328face'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '89a905f06a924850a394ac2daa335a08'
                        key: {
                            dashboard: '656b4fce8d9945f19187a4fbc5fa55af'
                            dashboard_tab: 'dd5f1a04978e4be4a8b6c107db8ffbcd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '89fc31eee0e3417c87e1aee67a4d0029'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'completion_tokens'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8a4fa97319af47c9a1a715c63684b3f5'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8a4ff2df57134a139206608f5ff03436'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            caption: 'Notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            caption: 'Detection'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8a8be215c14e474fa24f5457eda0dada'
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '8ae69781dcc546a1a78b27d726d6e3e9'
                        key: {
                            sys_ui_action: 'dfa6c3fea73a4258b03e2250631bceaa'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8af6b344d03546b3a72544af469e8721'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '8b5f80c64c364404b20e7705d724423b'
                        key: {
                            logical_table_name: 'x_2086130_aict_restricted_entity'
                            col_name_string: 'deal_code_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8b7ccb366825430eb72d26c260a75992'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'none'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b907f16f8c54db7a97b9199996ccd0c'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'matched_entity'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8bdab19af68a48af9bbc0ae0fb368668'
                        key: {
                            sys_security_acl: 'ffb8882935744c8f995a2565564981ea'
                            sys_user_role: {
                                id: '126ad28d2c2f410497f1e1a05940113a'
                                key: {
                                    name: 'x_2086130_aict.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c0c97b1694d47c789242ff88e4967f4'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c1825f085364b28bca138a5d27e6803'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triaged_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c3bf47eebc741618de0705e059c8563'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_code_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8c40612e8a2749a0bd502a286130c3af'
                        deleted: true
                        key: {
                            sys_security_acl: 'f7bac5b2992c4fc8ae1c6d09fa18a3cd'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c5e6ac4d116466abde6d8241e22776c'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8cef4ed8e14b4ce3ac9a5e8ca74c35a9'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'unregistered_agent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8cf72465c9184a41ab35f535330f1c8b'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8d9032011a144f37a2f4ca1b8da4e47e'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '43cbea2d562543ed88c6f0996e0b4dfa'
                                key: {
                                    table: 'x_2086130_aict_wall_clearance'
                                    short_description: 'Wall-crossing applies to public-side users only'
                                }
                            }
                            field: 'wall_cross_deal'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8dbbaec4d9724b63ae6d3bc13b58d14a'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triage_outcome'
                            value: 'escalated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '8e0bc768eb8c4287945a2917cba61d15'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8e0cb0ec01944ca480a46e929a65f842'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e391159ab034ccfa6b204b4d479bfd6'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8e3f2317c96a428dbc90c0b931b5e704'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '8e7e9b3646aa41ea89257c2c1ca2e782'
                        key: {
                            sys_ui_form: {
                                id: '1b90830ebafc40b0bb152a58505e76c6'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '87978c32d8f64902817d25ad2f201710'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Audit entries'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ede184958a24fc5b000b3bec304e142'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'quarantined_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8f226a44713443379c693ada3f0d2ec0'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'daily_token_budget'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f411a80e13648d88739f83bdb802e1c'
                        key: {
                            document_key: '895233326c274abcbc6ea424fad98f75'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f79e36dfe0e4da29baeda3bb241d2ca'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8fad6c9099d84affbbe237bdecfe4adf'
                        key: {
                            ui_policy: {
                                id: 'b0655ac4da6a4b139b3c082bf8805107'
                                key: {
                                    table: 'x_2086130_aict_breach_case'
                                    short_description: 'Closed cases are read-only'
                                }
                            }
                            field: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '8ffad3a6a0964492b5137b37689fa29f'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '905ab9ae79674ebfb9ff153603c25bb7'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90d57dbb852447d2ba63f89c9aed6ef4'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'evaluation_ms'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9104a2e251a84df69fbc1571e489f9e4'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'violation_threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9156182cfd9c45d7b9918bd7cf228cfd'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '916e5563fbab4d39a0a786934bae1b34'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'agent_identifier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9230567c3f614cfabbf9c2f9f40eaa53'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '923f12e45bd44b04920a39b7c32c7d66'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'total_tokens'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9264df91d2be459495d78c5149823421'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'daily_token_budget'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9266891cc38a4b7e8f2c56510861551b'
                        key: {
                            document_key: 'a344b3e8eaa44f6eb1b39c76fe4f7099'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '92919672740747a1ab7ff0feaa45a7a4'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'agent_identifier'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '930d00b0dd8f42fc9a524b66dcf2a3cf'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '93138457579d4482b3bb32270b12d670'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_confidence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93767f69171b4db8a43f635d6090aea7'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'matched_entity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93d8dc1631104d71aac32b8d55ff1ed2'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'prompt_tokens'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '93fc3bde390745ea957b6fd534a47301'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_confidence'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '943aa1a245c24dec9694d388e4783014'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '948a6f764e5d4e91af99933717581a6a'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94ad945cf83144c1b89a108fdf5f3d4c'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'llm_model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '94c92b090b6e4edabd18eeeea2b5be31'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'literal'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95f57f05bf244ea896013a55a2e0e1d4'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'quarantine_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '95f8ae3e6fe146ffa55ec297420474e3'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '963d6bd354a34b9db8973fb78ec2b83c'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'llm_model'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '96830b1991154a8bacd7d7f59afef81a'
                        key: {
                            table: 'x_2086130_aict_audit_log'
                            short_description: 'Hide detection fields on rows with no match'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '968358537cd248cf9a5dad321fc5e54d'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '96f53eb620e544d88d1c7ff45615245a'
                        key: {
                            document_key: 'd6c33861f61a432ca2566641531b6f17'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97140e42795a468583c4bb1035c6562c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_lead'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '975987f582cf464d8b75a8482d6eaad5'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_days'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '97b1e0c0657a4c199a0902e74f567784'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97d3b104ff164e9a9005488cb69b0d24'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '99ca554e21ad4903b7f5904b03e0e58f'
                        key: {
                            endpoint: 'x_2086130_aict_assistant.do'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a12ad39cf544a60bc883eb934517840'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'close_notes'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a9be72671da45519e20a20979775791'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_issuer_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9aa0dccdedde46e79606a5383e97fa11'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'triage_outcome'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ab074fd16f34c629aa1434ce215f348'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'match_method'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '9ac75acd0d9b45dba1ec287c7c5e11b5'
                        key: {
                            category: 'x_2086130_aict_audit_log'
                            prefix: 'SWA'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9bd8a8723a0f4b80a9b8e3a3260291b9'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'agent_id'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9bdd4f76691c490c8d734f0027d91475'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'skipped'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9c6220ca00a540f097283863a103ca34'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9c7ab76e96644006a8fe5cf0eabec2aa'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'expired'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ca9f484e7b1406ea5aadc62750190bc'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '6cb4a09f4f544cf88e7e547bfb383178'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9d37d9527e164093b7a86a670dcf077a'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9d4efb4a275644b4b2cd5f184ef4ddc0'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e26a05ef294493b98600314aa56d847'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_effective_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e36f58e9ccc48748782eb27774aae03'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9fb07a770b0d44ad8fa246c8a0925a4d'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9fc0462dfd814ecfbf26f004d50fdc9d'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'ticker'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a02a7317791d4e5cbe7a801816066e0e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'aliases'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a04904cfafa94ed7a017d9d5c54d7656'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0cdb66b8c1c4870997fa4c46e9d12d8'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'agent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a156367aa892456b822cc3fbf94da588'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_external_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1715a7eb1e54b9696fc32f8a38f3af2'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'triaged_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a1aa83c3ea5643f0baa8e33764c15419'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'budget_exceeded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a220a870fccf4882a09d219d86941869'
                        key: {
                            sys_security_acl: 'f3a56dfe2e2040948e82ec6d50056cee'
                            sys_user_role: {
                                id: '126ad28d2c2f410497f1e1a05940113a'
                                key: {
                                    name: 'x_2086130_aict.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a249cbc67cf347a8801a4f45dcd44915'
                        key: {
                            ui_policy: {
                                id: 'e75cd550f0f74f4fa8c9709231d11c31'
                                key: {
                                    table: 'x_2086130_aict_breach_case'
                                    short_description: 'Show the dismissal reason while a case is open or once it was dismissed'
                                }
                            }
                            field: 'dismissal_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2b66317bcaf4cf9add7904a25eef657'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a350b028131544d1910ba5a142d5a0ed'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'a45e9d2b73ee46c0bf9827a103696aa3'
                        deleted: true
                        key: {
                            table: 'x_2086130_aict_wall_clearance'
                            short_description: 'Hide the expiry until a deal is selected'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a5492c5f10df4912a93ff37df5489a8e'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'match_confidence'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a59c13ab6757463682eb0dd3c5f94738'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'violation_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a5d73bead1fa48ef812ef28a147762a0'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a5f6dc34035249149673eae19e8949e1'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'agent_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a7269b1fd94a4be188d1e05ca4430581'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a7ea6d6614aa47e992e527e11d236080'
                        key: {
                            sys_ui_section: {
                                id: '87978c32d8f64902817d25ad2f201710'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Audit entries'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '12M.x_2086130_aict_breach_case.x_2086130_aict_audit_log.breach_case'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a86d996ed88c4e7199e11f375dcbfd66'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a890f866947b424bba970522462748f3'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'valid_from'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a8b3c231784d4af79b16de094971695b'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a9272c326e5d48dc9d80c4d2b5a6fc52'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a99a49aaa62b450597895dd7bb95b71e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'descriptors'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'aa22c1cf458244aeac7979e1d4554826'
                        key: {
                            logical_table_name: 'x_2086130_aict_audit_log'
                            col_name_string: 'agent,sys_created_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa3b02028687474288fbd8afafa0ddd2'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_side'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa5be28de3704caf8139e1c732e09b39'
                        deleted: true
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_expires'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ab0c59a3b3e34e0583a72cf62dd50491'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'triage_outcome'
                            position: '11'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'aba74b45d5574a9eb6a7cdaca4251c29'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'aba8072988d64c0495f52c9bde0125ca'
                        key: {
                            id: 'd6c33861f61a432ca2566641531b6f17'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'ac3e97aeab12482cba55234f23972ab0'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'aliases'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ad94d6f92eee4ffa840cc27d0e7710b5'
                        key: {
                            sys_ui_action: '123ba8ec9e7b4e6d9388a205a6087e25'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'add7483088b546a797b62263a6d68a35'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '43cbea2d562543ed88c6f0996e0b4dfa'
                                key: {
                                    table: 'x_2086130_aict_wall_clearance'
                                    short_description: 'Wall-crossing applies to public-side users only'
                                }
                            }
                            field: 'wall_cross_expires'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ae7b241f1f364f3191c30042eb4cfaf0'
                        key: {
                            sys_security_acl: '33efcd478dc64019b63ccad619e3dba3'
                            sys_user_role: {
                                id: '126ad28d2c2f410497f1e1a05940113a'
                                key: {
                                    name: 'x_2086130_aict.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aeb12307e26344baa75f4c8b417a0178'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_issuer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aeccea317807481da293dfa5b7c07bee'
                        key: {
                            document_key: '82b67f7e24844378ab0f001d14391127'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'afd6693160a14911b2a19403a31f6329'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'afd876ecfa1d42c88a4cd968f17d1beb'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'afee3d9612ea4072803546979311800e'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'quarantine_reason'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b05f74db7ac24310a917b2ed6b25459c'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'total_tokens'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'b0655ac4da6a4b139b3c082bf8805107'
                        key: {
                            table: 'x_2086130_aict_breach_case'
                            short_description: 'Closed cases are read-only'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b0bff16c43674f38adebb5ef2ff19713'
                        key: {
                            sys_security_acl: '2a911fea560345f9905c00cabdd1c2c8'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b0e4ab4a87ee49e886135d97a6436675'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'redacted_excerpt'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'b1447d0d5aaf4de4ae5f183b367c897d'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'ticker'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b148dc608a044f98939a5b8fd683aba4'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'external_id'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b1b1c7e9abba4f2e9a0ab83649e84813'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b257431f3fc741439a0fff12cf1ac51a'
                        key: {
                            name: 'x_2086130_aict_agent'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b2d60f24e9dd46749130109a7d1ce855'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b2e83bb8ff04453bbaf85f4afde75020'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b2eb5092b26b4c84a1ff4879744627b7'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3abf0a108e0404f9e88b7b151db6adc'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal_lead_approval'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3deea6b3b4641ebb897821bb05adfc2'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'status'
                            value: 'retired'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b472986a5d284a49b1f701902da2152c'
                        key: {
                            document_key: '20a2a5bd5cc84baf961a07a44702d909'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b4eb59549cbe4a978c3d7269957dbd93'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'quarantined_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b51f6b4d9f8a49a9add9b2e135b8dbe6'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b579a660fe8649d59cff9c4c705674d1'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'agent_quarantined'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b69abea003a142a081f64a2949ea63dd'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b6a183b058b34a0eb303caf54e802d00'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b72a8bb9165e4683a30c75ce4879fb8f'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'agent'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b72aef57c3084bb7a829bebf094eda0f'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'agent_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b7455d758638438daecf77a21f0df45d'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'da03ac90ad6246fea27a5ffab6eb4c08'
                                key: {
                                    table: 'x_2086130_aict_wall_clearance'
                                    short_description: 'A wall-crossing must have an expiry'
                                }
                            }
                            field: 'wall_cross_expires'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b7dbe2c4459147c4ac786fbf37857e51'
                        key: {
                            ui_policy: {
                                id: '8376d5a801e64b4a863da722e8e2964a'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Submitted requests are read-only'
                                }
                            }
                            field: 'justification'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b8de3727ff1343e18a3a6923ac8ce3bb'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'request_id'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b8e02237701147d39b723eb3b3706fff'
                        key: {
                            sys_ui_section: {
                                id: '8a4ff2df57134a139206608f5ff03436'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b9550455e77e403a9e5c00671c2394d4'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9a8e372b119471293448bb51a4aa0c4'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b9ca5ed131ea4659aaed47c1e4a0406d'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ba38e91c379641ba8509d18e1279d68d'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ba76b191917c40708848871507b26420'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'valid_from'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'baaa173688a949c5a9c179a4da3be207'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'llm_model'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'bac8101821524b279b1a9c9fdcd7c391'
                        key: {
                            sys_ui_form: {
                                id: '2ac7b87aa0234709b6ba39b642e3799c'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8a4ff2df57134a139206608f5ff03436'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bb4f69b1b87c47f6b5a26e75e8ea89d1'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'none'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bbe72d6528fb4b5a9cea614d2911537e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_code_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bc135be2be8a49aba499b3ca4e3ecc45'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bc28c81ca879409a85f6f99826b64f53'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bcbd7f2f271c434881a6b297e0273697'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            caption: 'Approval'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bcd673fb9a4a4a17b6f2ce123d970e98'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            caption: 'Detection terms'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd3b4e693e884ffa8f13a58ffb467c54'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'effective_from'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'be0717b068094248bf47609d7006ea17'
                        key: {
                            ui_policy: {
                                id: 'b0655ac4da6a4b139b3c082bf8805107'
                                key: {
                                    table: 'x_2086130_aict_breach_case'
                                    short_description: 'Closed cases are read-only'
                                }
                            }
                            field: 'dismissal_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be7a82160cc54c4c996de0adc3d78596'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'bebeed7f1a84441eb28f495d3cc90877'
                        key: {
                            id: 'b5c1d8b21276454faa29932fc842d3c5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'bef7e18e92f8491d9d5fc462e552eb4b'
                        key: {
                            id: '82b67f7e24844378ab0f001d14391127'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bf603e32a02849d290e386214a397a76'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bfd6a02fc0644b11aa3836cf9eee9b71'
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bff9ab67b31440d1a6ad845c099914a9'
                        key: {
                            list_id: {
                                id: '6305de5953aa49459963c0f22b0bfae4'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c03ce40197c94575917859117c6a0b1b'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            value: 'm_and_a'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c083cbab7a2a4abab1bed0bf28a4f441'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'violation_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c13969dd97104cc9a2aaf4126bf7a0a6'
                        key: {
                            document_key: '1fd9c545c9bd46588fd45ad89b9a4fee'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'c1418c6e50324c73ae4752b62bf00be9'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            caption: 'Case'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c19bf25256294fa9a93a00f0d6d5e380'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1cc1113541f44cfaba899362ab7e0ef'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'matched_terms'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c22ac4ff63e046f4a9676e9533bf3645'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'c23ab95c9a044d3597ab62bf326782d9'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'deal_code_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c2a3c2eddad247368123f7666f220c40'
                        key: {
                            list_id: {
                                id: '8435e0b04c3247a2a1e0deca15a1f871'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c36acbd7fbaf4b548bb8f08b763d77dc'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'closed_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c39d31e9b08648a286db02eaa557aa2e'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c3a05145d3394427b971ae59ff26e5ec'
                        key: {
                            ui_policy: {
                                id: '1bdd5c2d6ae248ebb05c64804c8c1bee'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Hide workflow fields on a new request'
                                }
                            }
                            field: 'closed_reason'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c415b6e23af1411bb0faca87c7b840ce'
                        key: {
                            document_key: '1d5cf83ecee14096a0055dad3b26d4c9'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c4940d1cebcd4d19b363ba34f88f1495'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'wall_side'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c51b21faad784e64b0c59edde62ab2b0'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'c5405d159383468a96afcbd23e6be389'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c546f513c9634f7d975ab49de37e867e'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c57424ff0ed4457c98d7d4ee32f54d29'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5a675c33b5d49949e70969573b67f91'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'semantic_checked'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6442739caa3414490783a05c88eef7c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'aliases'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c649483e055e4556afacaeba5e4d13a7'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c654b255084f453c981426cf2418ff9b'
                        key: {
                            sys_security_acl: '06d04b806d734895bbb97000745b9278'
                            sys_user_role: {
                                id: '126ad28d2c2f410497f1e1a05940113a'
                                key: {
                                    name: 'x_2086130_aict.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'c69a367181c34893ac23f204dc4e7343'
                        key: {
                            logical_table_name: 'x_2086130_aict_audit_log'
                            col_name_string: 'request_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c6a05f5880e14eaa88e6406667bb750e'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c70f409dc8f24f7cb4e037fc654107a7'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'justification'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c728369ff93e45a1887f043f4be5e11e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'last_synced'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7320a08d3c94b158c5db072553abe9e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7a765304898474eb49a8f56a8983626'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7d6498e5cdc4ab89894c0c929979eaf'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'content_hash'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c876e2ee10094036bc93fdb280871d48'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c8793c4fc5bd43e99d263edf02a8d4c3'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'issuer_name'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'c8b03f7d2a8442b7a798095bcf1ed644'
                        key: {
                            sys_ui_form: {
                                id: '1b90830ebafc40b0bb152a58505e76c6'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c8bd4e7154fb45149dfead34f732f731'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c9463264fa524881bc6255d63318d0fb'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'violation_type'
                            value: 'restricted_ticker'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c96f8460e6ae46e18d55a8ec64c0b6e9'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9cd19beff3040b1a5cca132e2996109'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'valid_from'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9e5ed1c5fad483f9ed1b64e18cb5210'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'evaluation_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca022fc2f15249fe8511cf403c75e131'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'matched_entity'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ca2e35dbda494dfc8053cf3cc93c0ff7'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ca75cc5fc6ca4eb983672e6fc29adef2'
                        key: {
                            document_key: 'e22a6da0a2bc48aa91cbdeb2b06e41b5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'caa22e1db78440149bef000019876231'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'caa73de7ce1145ab8fae4334812b3fd1'
                        key: {
                            id: 'bd6d324af09048b089f441ebcd4f0d61'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cab5fadeeb574df4b1c4c56dff4cf1ab'
                        key: {
                            document_key: 'a11ca34cc5894f25895627ef2cda78c0'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cad4b0196d4840eea9227a53075247f1'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'possible_mnpi'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb61daac56734857aff608a7c12caa5c'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb6c7e43ee3a4765ae518b8a0980a446'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'triaged_by'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'cb9cb8a5a8b04281957c488b9acffcb6'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'issuer_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cbf9c76ebf0442a3886a1042958aed49'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'valid_from'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cd754be6c2524099a31925991706df8a'
                        key: {
                            sys_security_acl: 'ddb3abe19fa6463f8c568ff49905f798'
                            sys_user_role: {
                                id: '126ad28d2c2f410497f1e1a05940113a'
                                key: {
                                    name: 'x_2086130_aict.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cd9173e6a79a4f37af17719bf5c4f622'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'owner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ce3b0f30b9b5487fb7a09a889c163b9f'
                        key: {
                            list_id: {
                                id: 'b257431f3fc741439a0fff12cf1ac51a'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'wall_side'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ce610e77a7704f0197a5597597282553'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ce6e7e800a364aed85e9ac0c4bdc5c83'
                        key: {
                            ui_policy: {
                                id: '96830b1991154a8bacd7d7f59afef81a'
                                key: {
                                    table: 'x_2086130_aict_audit_log'
                                    short_description: 'Hide detection fields on rows with no match'
                                }
                            }
                            field: 'match_confidence'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ce8870599b4a4cc498527be720720e3e'
                        key: {
                            sys_security_acl: '1421f7c895784333a5382e59ae8e024f'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cf53ef140ec840f2937fa66e2d6367a1'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cfbeabfcad944dbabd58b91d9a87777d'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_aliases'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cfe57ca8435f4dfeb5b783b5fbae59e0'
                        key: {
                            sys_security_acl: '27efb76497e04f69a4cabb66dd60a055'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'cff518f64b914995ad1eec29fd47ad2c'
                        key: {
                            sys_ui_action: '4d69f6a4de094246830c3bfdfa82fbfb'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd01e43a668a049a184de1c7c8893fbc7'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd148f4723a514dd7aeb3ba0ded838059'
                        key: {
                            sys_security_acl: 'b4acb45c681542dab5786b33af00d739'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1932f0fa1944349af2ff4022dfeeb7b'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'agent'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd1eaf81faa8745f08d1132f80ff01d42'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'd2de68ce96cf44658c1091c19c8d2ecc'
                        key: {
                            sys_ui_form: {
                                id: '2ac7b87aa0234709b6ba39b642e3799c'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bcd673fb9a4a4a17b6f2ce123d970e98'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Detection terms'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd2e3682fa52f4d26b52abfa1cea6966e'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd31c597086074e73a4f58807453bf3ff'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'valid_from'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd3252b9cecb34813b53dfdea8af262e9'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'match_method'
                            value: 'descriptor_context'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'd3670d7ac10a4bb8a8efcde1b685d276'
                        key: {
                            sys_ui_form: {
                                id: '6004fc3f54b243fd82299c2ec2a2fc0d'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd40e36396ada46b686f80938d50c8c66'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'd4106c8e800141b5b1a1820c390f28a6'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'effective_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd4940dc52de24a3899968ffa56c7cae6'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5f3d0a900064d999e899a5ca4d66676'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd612b64c5df848c7b412177fa98994ce'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd619007902c54c3fad85b291c4841862'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'd649bb08763349a9baffb786b4d75c75'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: '1c4f66e471c345fdb9f1d9c157095c27'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd6869b59b6f5429388f33f3239b10888'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'd7cbc28a866849ba9a784836d7e2b896'
                        key: {
                            sys_ui_form: {
                                id: '8e0bc768eb8c4287945a2917cba61d15'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd88700076343403d8086c6a35fe29e6d'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'skipped'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd891c1d290fa4bfeb11ccaffa2411a02'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'breach_count'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd8a06a1d8e5b4efc90c23961f2a005ed'
                        key: {
                            sys_security_acl: '2ec190fdf78b46a18c2b64964aef9cb7'
                            sys_user_role: {
                                id: '126ad28d2c2f410497f1e1a05940113a'
                                key: {
                                    name: 'x_2086130_aict.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd8aa6cc382e0497a947e9ac770347b80'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'normalised'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd8b1e1eec1174f4991ff062cb0ee1fbc'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                            value: 'engine_error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd8e2b12ffa364017ae2dc1d40cd58e34'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9dc6d47cc0e4a6ebf16c6f99261e071'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'completion_tokens'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'da03ac90ad6246fea27a5ffab6eb4c08'
                        deleted: true
                        key: {
                            table: 'x_2086130_aict_wall_clearance'
                            short_description: 'A wall-crossing must have an expiry'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da6253bcdc7e48519c2620decd4e2ac2'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_deal_code_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da8c711cff0244c8bcb18f20c81b6822'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'evaluation_ms'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'daa73377a1e9475a946b7b8ddfad9551'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dac9d246e7fd48b5afbd4cd26c4dcb67'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'prompt_tokens'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'daf763bd6ea741a38df0868faf1ce85c'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db906de5ea684e13b8976d229ee3f904'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'user'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'dbbf5f8e248e41f08289659b5fda93b6'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            caption: 'Decision'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dbc82757b71249e2aa0d41dadfffd517'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dbe017913f5d42bbb7d0dd1a4d01fc17'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'dc6c02d057dd48e58627faa19a09ecaa'
                        key: {
                            id: '1fd9c545c9bd46588fd45ad89b9a4fee'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc8de94c0f3c429e87317fc5807927ed'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '89ee19f7550240dfb77e219fb6200e37'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc9150da9ed1430597d3bc9e0acec65d'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal_lead'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dcc8660480014c51bd3eb64f866d1443'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'matched_entity'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dd1137a551b140fda3690b57f21dcf0b'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            value: 'follow_on'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dd5427b7088848b29f1ce45ab42af259'
                        key: {
                            sys_security_acl: 'e7b9d84b72c74ee8827083e64b3c7360'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dd7d65102abf453e85ea090223803cf8'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'wall_side'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'de051ca7b0214b67b8987061558882e9'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'de3db2ce4b424285b2970db0f8f2458b'
                        key: {
                            logical_table_name: 'x_2086130_aict_breach_case'
                            col_name_string: 'agent,matched_entity'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'de47112331a14c52b1ff22929ff3bdd7'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                            value: 'benign_context'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'de506e6c1d5744099057143154311881'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'violation_threshold'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dfc01cb22732479794f49ca097bff4a4'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'status'
                            value: 'quarantined'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e05623f42b3f44f494cdf0227b1b7a0e'
                        key: {
                            document_key: 'a43ecb423cca40eda9f9c6c685aba28e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'e08679fa1a8d4790b7f7c3f1e1f88250'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: '3cf8986efe124379a68b35faf8a13554'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e0df185eaa744722a321ad3da8c04cca'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e142fa9becf144dead82b7359b2063d0'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e152cd02afed47a6b4aeff175b68e2c1'
                        key: {
                            sys_security_acl: '1ec34917c6ff474f9903dc10c49f68ed'
                            sys_user_role: {
                                id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                                key: {
                                    name: 'x_2086130_aict.compliance_officer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e152d7ff0673406893c68feacc3fcb04'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'e1b5c3a32da44ff79b74db829b046295'
                        key: {
                            map: '30e508b5e5264f86b6c9f6e671dbe6bd'
                            target_field: 'effective_from'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e1d7480413db446e99fa3ecc5796ab36'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_external_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e2294323c5b5422b941f35c1e923f15f'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e24409b10b964762a4cd8e7435770e89'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'wall_side'
                            value: 'private'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e2bd9c2417314f669a8305c825e6595f'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'list_type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e33840c2989c4ecd8e748c184c74c0f4'
                        key: {
                            ui_policy: {
                                id: '8376d5a801e64b4a863da722e8e2964a'
                                key: {
                                    table: 'x_2086130_aict_wall_crossing'
                                    short_description: 'Submitted requests are read-only'
                                }
                            }
                            field: 'user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3cd7d45599640bc92b95550f85c264e'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'effective_from'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3d5aa2d4d664c949d75a4b373b4b575'
                        key: {
                            sys_ui_section: {
                                id: 'c1418c6e50324c73ae4752b62bf00be9'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e4b7ae0d56a041f2bfcc7717ec12dc3c'
                        key: {
                            list_id: {
                                id: '6490cd7701dc49f994681e3265218e32'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_breach_case'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e5f7518a264e48599a61f86e69fa2ea6'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ticker'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e5f98e7020f949d8a5d9d69637db75d3'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'violation_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e685e6ba3dfc4afd9d53247073bc4ac2'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e70afc543d3b48418b34c44a866809bf'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e71ba35920fd44f5874a628957f51687'
                        key: {
                            sys_ui_section: {
                                id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'e75cd550f0f74f4fa8c9709231d11c31'
                        key: {
                            table: 'x_2086130_aict_breach_case'
                            short_description: 'Show the dismissal reason while a case is open or once it was dismissed'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e7af2857b1e4474398c0e9b9325a83e4'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e82f9d5128bf4a31b2f83532fdef6dbf'
                        key: {
                            list_id: {
                                id: '97b1e0c0657a4c199a0902e74f567784'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'agent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e832559c50084be29efb8bc4d5a0ec7e'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'breach_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e87b798f1d8943889d4f40edde7fecb6'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'x_2086130_aict_agent'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: 'e967d2dba4eb4352ab225a91330dbc79'
                        key: {
                            dashboard: '656b4fce8d9945f19187a4fbc5fa55af'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e9d1ec60ae2c40719e3ca5fda03c6deb'
                        key: {
                            logical_table_name: 'x_2086130_aict_wall_clearance'
                            col_name_string: 'user'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea58f7f5623444898a90b50c806fd85d'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea7ce5ba11394c43af326c852c66d311'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'eb1c5e6cd04146b1abbf01ded98141df'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: 'ec9bb18fd99e46e6beb0d4ad5cc05766'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ebb6ef7b4f604a59888f4eea6baa4c1a'
                        key: {
                            ui_policy: {
                                id: 'b0655ac4da6a4b139b3c082bf8805107'
                                key: {
                                    table: 'x_2086130_aict_breach_case'
                                    short_description: 'Closed cases are read-only'
                                }
                            }
                            field: 'priority'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'ebc547de158f405793666c4eaf64bf9f'
                        key: {
                            sys_ui_form: {
                                id: '5da8333f159f4530ab4bca9521b5baec'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0095eda7531348018fe02e21600e148e'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Audit trail'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ebe6d2f21d3b46df8846f935979ca678'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            value: 'restructuring'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ec2024b55a0046a393a0833cf4fa12cd'
                        key: {
                            sys_ui_section: {
                                id: '704a2aef49ab433c8608078d877e0e05'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec35f4628db4429ca2ccb841aa55f55c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'list_type'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ec4570203f2d42ef9f2d8d9e4f716fe8'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec583bcb01ef475090d70a3640d7c1c4'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed3e3326f01246e0bd059a54ae58d119'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed9d3a68f0d2469c80eb7f64adcdd5f6'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'first_breach'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edc79fb75c58417284ed9101516abeba'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'content_hash'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ede16ef367a349788b48e221c55745b5'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_deal_code_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eea97181a93d41f590df747b6de69b9d'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'wall_side'
                            value: 'public'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ef4d78c579d14ba7aba259a2c43bbcd4'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'revoked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ef5c6f94ccb94edda47a28084a2e1385'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'agent'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ef6f6bc8f2a74a47a4afe22fd03ff6fe'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'efd9c61cfdb0438cbdef000bcb11b6f8'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'deal_lead_approval'
                            value: 'not_requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eff3604644cd47689de32ddce3f5c6db'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f02f3cfb8c794f6d9afbc89f3025b26f'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'active'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f032bcbbdc344c4fb383edfc92ef46fb'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f040d4e9f0c24b7a904208999d2d62ea'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f055822405ad49d7bc440dfa4e64f90b'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f0ca10b54ef044f9a547921daec02a0f'
                        key: {
                            list_id: {
                                id: '5eae936fa2004fbbb0fef137dc8bac45'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'deal_lead'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0dcec87e7cd4e4a98ed64948f641015'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                            value: 'wrong_entity'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f10b0a19becb42849f34a7d13e914d29'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'list_type'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f13834f8f8a4453e881a251a2e32f29c'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1748690466b4480b751fada1895661e'
                        key: {
                            sys_ui_section: {
                                id: '6dcabf8ee7ea4dc2869e1a2f5ad20fc4'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Circuit breakers'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'quarantined_at'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f1a9efbfa493458d9d7cb195d72acdc6'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f1f2f3ba708941c5b9c2778040b6435d'
                        deleted: true
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_deal'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f271cd5d57a547af839098e365a1fd01'
                        key: {
                            document_key: '365151f25c8c4e7c8f146584443a549a'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f2820e213b72488781d47c6ac5e2d4b2'
                        key: {
                            document_key: 'ccbc605cd4c944a4b63535cae4de23ae'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f29658b74b884e7995c1d6a64a2bc2c8'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            caption: 'Detection'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f2a55bccc08545349383327eb60d5283'
                        key: {
                            document_key: '40e63a8f63634954b373ff198dbc00ef'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f31c2b3bc2c24d1d9ea97f7b0ef90175'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'issuer_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f32363b2f2ce404e958dc239a6e672df'
                        key: {
                            sys_ui_section: {
                                id: '8a66796b696f47e2b335bcf0c2f3f3ae'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Detection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'redacted_excerpt'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f3dfcb39bc0c44fbb42ae903dcfcec30'
                        key: {
                            sys_ui_section: {
                                id: '64b1288c6bfe4261990c6bb6372dbb19'
                                key: {
                                    name: 'x_2086130_aict_breach_case'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f437f664e5b740208741181731570998'
                        deleted: true
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            caption: 'Wall-crossing'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4508850acea4cddbd9b6c5864489482'
                        key: {
                            sys_ui_section: {
                                id: '3804edf3a44947d88409498bffb94100'
                                key: {
                                    name: 'x_2086130_aict_wall_clearance'
                                    caption: 'Clearance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'justification'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4bb0247a00e45538d279cc40bc8bd8c'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'violation_threshold'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f56f2a0ebff34081ada6fe070df8af65'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f597d01c9bc94c1387b11af083efe3a3'
                        key: {
                            sys_ui_section: {
                                id: '6a26c387002f4708ba3d87e9d94d1714'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Agent'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'wall_side'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5e3ba45d0664a24a910767a4d861d66'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'state'
                            value: 'requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f62ca25e2c514044b768cf04279d57ef'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'fuzzy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f660d1bf1c6846398d4aae1d64235aa4'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_effective_from'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f667eb484f1e4e08911ad94f7c3bb32e'
                        key: {
                            sys_ui_section: {
                                id: 'dbbf5f8e248e41f08289659b5fda93b6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decision'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f718f6b7497e425dad738025722b4fb1'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'matched_terms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'f76fcf10582645deaf1933d917173711'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: 'b8eccfd98e05424382d463616960ea17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7887a156f424e1b8c0d563de11c1771'
                        key: {
                            sys_ui_section: {
                                id: '2c1e26720b694d77a28e67cba0b471d1'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    caption: 'Usage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'f809228a0ae4481e90d47a31e8eb96da'
                        key: {
                            category: 'x_2086130_aict_wall_crossing'
                            prefix: 'SWX'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f830cf6752314ddfa3d849e1afb28803'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                            value: 'public_information'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8b0bf4220cd490dac6ac92c63053fb8'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'compliance_approval'
                            value: 'requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f8c00ae2127d4b14a71eb40ccf1c42cc'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_descriptors'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f90a58f723b64032baa6f144af953deb'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
                            value: 'allowed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f9e983901bfd4257b12e0f1e38e7eeba'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'direction'
                            value: 'response'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fa1d204de8f9493eaf9fd18a61177559'
                        key: {
                            sys_ui_section: {
                                id: '69a17f0bc8f94ee4beeb1ea182ae96b8'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Deal'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fa435a4eb5824790b579d71e3754c62a'
                        deleted: true
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_deal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fa5ba6a76dc84c5f92facd03103d02b6'
                        key: {
                            document_key: '5436490501ea4c3885a00deaa8e3fae0'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'fbd087ab77f24606818554af58b506a4'
                        key: {
                            ui_policy: {
                                id: '96830b1991154a8bacd7d7f59afef81a'
                                key: {
                                    table: 'x_2086130_aict_audit_log'
                                    short_description: 'Hide detection fields on rows with no match'
                                }
                            }
                            field: 'matched_entity'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fc2f6207e2474f36ae50c403766a6a40'
                        key: {
                            sys_ui_section: {
                                id: '0095eda7531348018fe02e21600e148e'
                                key: {
                                    name: 'x_2086130_aict_agent'
                                    caption: 'Audit trail'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '12M.x_2086130_aict_agent.x_2086130_aict_audit_log.agent'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fcb7bd3d95ae498daf74f10ab03ad6c8'
                        key: {
                            name: 'x_2086130_aict_restricted_import'
                            element: 'u_ticker'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fcc7dd11cf18449399ace6a37bd708dc'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd346627ab10402e8503002042af01f1'
                        key: {
                            name: 'x_2086130_aict_wall_crossing'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd45f340c86046bdb2d9a34e36d4a5f6'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd569fa081574036a1be3df309875873'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fe2b66933fbe41b3966feee0fd38a921'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fe5f0f963d224879ad08bf1d06298f53'
                        key: {
                            sys_ui_section: {
                                id: 'bcd673fb9a4a4a17b6f2ce123d970e98'
                                key: {
                                    name: 'x_2086130_aict_restricted_entity'
                                    caption: 'Detection terms'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'a9d1b787f7364176ab933d4e88c8a275'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fe79fdb690b4450e80df81ad90f47c35'
                        key: {
                            document_key: '3662c3fac446489fbd04f7c4d884182e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fe828e4258a04d2695cdde74e765b1ce'
                        key: {
                            sys_ui_section: {
                                id: 'bcbd7f2f271c434881a6b297e0273697'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    caption: 'Approval'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '12M.x_2086130_aict_wall_crossing.sysapproval_approver.document_id'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'feca7ca9896b42a5b79762e88ba20f0c'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff0d6802e4a94151b3038b8f747b64b7'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ff21e3c4320549da979ed714c16140af'
                        key: {
                            list_id: {
                                id: '40bba9ec6277447ea8c4945fb2e68249'
                                key: {
                                    name: 'x_2086130_aict_wall_crossing'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ff43b047c7034983b59c62e76a2cb2e7'
                        key: {
                            list_id: {
                                id: 'e87b798f1d8943889d4f40edde7fecb6'
                                key: {
                                    name: 'x_2086130_aict_audit_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_2086130_aict_agent'
                                }
                            }
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff529110ad2e43aeaa0270f83074e608'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                            value: 'none'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ffe64dcc7ed548399c26a28757f61d0f'
                        key: {
                            name: 'x_2086130_aict_breach_case'
                            element: 'dismissal_reason'
                            value: 'test_traffic'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
