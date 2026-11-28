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
                    }
                    acl_clearance_write: {
                        table: 'sys_security_acl'
                        id: '1ec34917c6ff474f9903dc10c49f68ed'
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
                    annotation_entity_terms: {
                        table: 'sys_ui_annotation'
                        id: 'a9d1b787f7364176ab933d4e88c8a275'
                    }
                    annotation_wall_cross: {
                        table: 'sys_ui_annotation'
                        id: 'b3d2420859f34a51b353133e76a6c820'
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
                    br_restricted_entity_normalise: {
                        table: 'sys_script'
                        id: '56ca34b2375545c79c4894e5a6613fba'
                    }
                    br_token_budget_monitor: {
                        table: 'sys_script'
                        id: 'e40edbdb24df4b37923dac63a4d8f129'
                    }
                    csp_read_sys_user: {
                        table: 'sys_scope_privilege'
                        id: '133a262d578e498a9a549d616a42bf75'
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
                    event_mnpi_breach: {
                        table: 'sysevent_register'
                        id: 'd220cd63c6a74a24a19f04107dfa2b39'
                    }
                    fix_seed_demo_data: {
                        table: 'sys_script_fix'
                        id: 'df7282b8242042779b70a81d3b92df80'
                    }
                    group_ai_operations: {
                        table: 'sys_user_group'
                        id: '7c7035aa05fb4065b2b2c9192ad45aff'
                    }
                    group_control_room: {
                        table: 'sys_user_group'
                        id: '85c3ee505b4e42098788d48f9fdcbc51'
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
                    notif_mnpi_breach: {
                        table: 'sysevent_email_action'
                        id: 'fa906617ec4a4edda6410c47255626c4'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '2a42c79957cb407fa91846a5511628d0'
                    }
                    prop_breaker_window_minutes: {
                        table: 'sys_properties'
                        id: 'f10ee37705a44f7fb51a89ec717b7afa'
                    }
                    prop_cost_per_1k_tokens: {
                        table: 'sys_properties'
                        id: 'bca92eff9f5e4adc9dfdfed983a1e211'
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
                    prop_semantic_timeout_ms: {
                        table: 'sys_properties'
                        id: '205faaa73cf34510ab51b07abf986b47'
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
                    si_ai_control_tower_broker: {
                        table: 'sys_script_include'
                        id: 'fe08ed6c33ab4e7abf4ccbe48d0769df'
                    }
                    si_mnpi_semantic_classifier: {
                        table: 'sys_script_include'
                        id: 'b3b16cc49f1241f48c8728499091d496'
                    }
                    si_mnpi_wall_validator: {
                        table: 'sys_script_include'
                        id: 'd7c0708a5203407c89225947d7801cb7'
                    }
                }
                composite: [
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
                        id: '04a86fc60bd84e1b824dc492970d778b'
                        key: {
                            document_key: '20a2a5bd5cc84baf961a07a44702d909'
                            variable: '42f2564b73031300440211d8faf6a777'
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
                        table: 'sys_documentation'
                        id: '08d58cf40b8f40c6a79957e3eb8fb89a'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'semantic_profile'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '0a0d00c3f9304817bdf2a59b7b189116'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'quarantined_at'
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
                        table: 'sys_documentation'
                        id: '103c1963a926475a9479958a29c52d42'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'semantic_checked'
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
                        table: 'sys_dictionary'
                        id: '146d9538b31c42818850693f0ff7249c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'notes'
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
                        table: 'sys_variable_value'
                        id: '1a52ea7153ae4b35867a18d46bb4ab90'
                        key: {
                            document_key: 'bd6d324af09048b089f441ebcd4f0d61'
                            variable: '989d9e235324220002c6435723dc3484'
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
                        table: 'sys_user_role'
                        id: '1ba7372894804ec5a6a2e8132ed2c0f3'
                        key: {
                            name: 'x_2086130_aict.compliance_officer'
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
                        table: 'ua_table_licensing_config'
                        id: '1d254ec7b4dd47ea9037f66d8198bd6c'
                        key: {
                            name: 'x_2086130_aict_agent'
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
                        table: 'sys_atf_test_suite_test'
                        id: '22dc12878bf341c1b8a8d5072abb9a89'
                        key: {
                            test_suite: 'e074f8d25f944972b1a1331ce32b9ce1'
                            test: '2e73afdce6e5431aa8b451d7f81efd79'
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
                        table: 'sys_ui_form_section'
                        id: '26760f05e37d41a8889e8bf308bbbffc'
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
                        table: 'sys_variable_value'
                        id: '2b64a3e8e49b464dba97c2a73fc91c44'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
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
                        table: 'sys_documentation'
                        id: '3621e14f78154583a16c18551a5fc79e'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'llm_model'
                            language: 'en'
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
                        table: 'sys_ui_list_element'
                        id: '3751cac0f6b047428d66b1fd892b2413'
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
                        table: 'sys_documentation'
                        id: '39342963d0ca48eb812c90337fdc7398'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_type'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '434c0f3c6f3a42ad97f62348ac0ebcac'
                        key: {
                            name: 'x_2086130_aict_agent'
                            element: 'released_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '43cbea2d562543ed88c6f0996e0b4dfa'
                        key: {
                            table: 'x_2086130_aict_wall_clearance'
                            short_description: 'Wall-crossing applies to public-side users only'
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
                        table: 'sys_variable_value'
                        id: '5f8639796de8462ea36320426e2c9c6f'
                        key: {
                            document_key: '1ddf5e46e2e640a399fcca8d25bbcb9d'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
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
                        table: 'sys_db_object'
                        id: '618cd4b8fdf24718b5862109d1b0f1bb'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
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
                        table: 'sys_variable_value'
                        id: '638787c768294e7284e173430aed4652'
                        key: {
                            document_key: '8b65c12e31054a4fb6b6d7ec25f494f2'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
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
                        table: 'sys_ui_policy_action'
                        id: '690e8b9ff2ff43b48af3a6ef1cc35002'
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
                        table: 'sys_documentation'
                        id: '692b6c90732b42de8baad7c3cc6936b9'
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '76199d6b78724b5fadd5ba85da34e314'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'completion_tokens'
                            language: 'en'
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
                        id: '7d6c1ac2c5a24b62a2db8051566229c7'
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
                        table: 'sys_variable_value'
                        id: '7ed377c30a8543c9aceef3d7a03481ca'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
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
                        table: 'sys_variable_value'
                        id: '82dc91cbee75452da60b419c29110e6d'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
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
                        table: 'sys_dictionary'
                        id: '89fc31eee0e3417c87e1aee67a4d0029'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'completion_tokens'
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
                        id: '8c3bf47eebc741618de0705e059c8563'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_code_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8c40612e8a2749a0bd502a286130c3af'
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
                        table: 'sys_variable_value'
                        id: '8e3f2317c96a428dbc90c0b931b5e704'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_documentation'
                        id: '916e5563fbab4d39a0a786934bae1b34'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'agent_identifier'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '97140e42795a468583c4bb1035c6562c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'deal_lead'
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
                        table: 'sys_documentation'
                        id: 'a0cdb66b8c1c4870997fa4c46e9d12d8'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'agent'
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
                        table: 'sys_dictionary'
                        id: 'a2b66317bcaf4cf9add7904a25eef657'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'a45e9d2b73ee46c0bf9827a103696aa3'
                        key: {
                            table: 'x_2086130_aict_wall_clearance'
                            short_description: 'Hide the expiry until a deal is selected'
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
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_expires'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'add7483088b546a797b62263a6d68a35'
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
                        table: 'sys_variable_value'
                        id: 'b6a183b058b34a0eb303caf54e802d00'
                        key: {
                            document_key: 'b476dadb3a3c464e913e9886955c5dce'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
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
                        table: 'sys_variable_value'
                        id: 'c13969dd97104cc9a2aaf4126bf7a0a6'
                        key: {
                            document_key: '1fd9c545c9bd46588fd45ad89b9a4fee'
                            variable: '42f2564b73031300440211d8faf6a777'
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
                        table: 'sys_documentation'
                        id: 'c7320a08d3c94b158c5db072553abe9e'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'active'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: 'c8bd4e7154fb45149dfead34f732f731'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'decision'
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
                        key: {
                            table: 'x_2086130_aict_wall_clearance'
                            short_description: 'A wall-crossing must have an expiry'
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
                        table: 'sys_variable_value'
                        id: 'e7af2857b1e4474398c0e9b9325a83e4'
                        key: {
                            document_key: '30e106c881284c83a80c99f94b1ad002'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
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
                        table: 'sys_dictionary'
                        id: 'ec35f4628db4429ca2ccb841aa55f55c'
                        key: {
                            name: 'x_2086130_aict_restricted_entity'
                            element: 'list_type'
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
                        table: 'sys_dictionary'
                        id: 'edc79fb75c58417284ed9101516abeba'
                        key: {
                            name: 'x_2086130_aict_audit_log'
                            element: 'content_hash'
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
                        table: 'sys_variable_value'
                        id: 'f040d4e9f0c24b7a904208999d2d62ea'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_deal'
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
                        table: 'sys_ui_section'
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
                        key: {
                            name: 'x_2086130_aict_wall_clearance'
                            element: 'wall_cross_deal'
                            language: 'en'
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
                        table: 'sys_variable_value'
                        id: 'fcc7dd11cf18449399ace6a37bd708dc'
                        key: {
                            document_key: '32e59778e9c84fdb8e0de61397bb362f'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                ]
            }
        }
    }
}
