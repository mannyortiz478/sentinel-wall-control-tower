import { Dashboard } from '@servicenow/sdk/core'

/**
 * Control Room dashboard (Platform Analytics). Widgets read live tables and
 * respect table ACLs: application admins see agent and audit widgets, while the
 * breach-case and crossing widgets show data to Compliance only.
 *
 * 48-column grid. Tab 1 is the operational view; tab 2 is the triage and
 * threshold-tuning view built on case outcomes (dismissals by match method).
 */



export const controlRoomDashboard = Dashboard({
    $id: Now.ID['dashboard_control_room'],
    name: 'Sentinel-Wall Control Room',
    description: 'Information-barrier breaches, agent health, token spend, detection mix and case triage outcomes.',
    active: true,
    permissions: [
        { $id: Now.ID['dashboard_control_room_perm_compliance'], role: '1ba7372894804ec5a6a2e8132ed2c0f3' /* x_2086130_aict.compliance_officer */, canRead: true, canShare: true },
        { $id: Now.ID['dashboard_control_room_perm_admin'], role: '126ad28d2c2f410497f1e1a05940113a' /* x_2086130_aict.admin */, canRead: true },
    ],
    tabs: [
        {
            $id: Now.ID['dashboard_tab_overview'],
            name: 'Control Room',
            widgets: [
                {
                    $id: Now.ID['dw_open_cases'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 0, y: 0 },
                    componentProps: {
                        headerTitle: 'Open breach cases',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'active=true', id: 'ds_open_cases' }],
                        metrics: [{ dataSource: 'ds_open_cases', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_quarantined_agents'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 12, y: 0 },
                    componentProps: {
                        headerTitle: 'Quarantined agents',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_agent', filterQuery: 'status=quarantined', id: 'ds_quarantined' }],
                        metrics: [{ dataSource: 'ds_quarantined', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        enableDrilldown: true,
                    },
                },
                {
                    $id: Now.ID['dw_breaches_7d'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 24, y: 0 },
                    componentProps: {
                        headerTitle: 'Barrier violations, last 7 days',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2086130_aict_audit_log',
                                filterQuery: 'violation_typeINmnpi_wall_breach,restricted_ticker^sys_created_onONLast 7 days@javascript:gs.beginningOfLast7Days()@javascript:gs.endOfToday()',
                                id: 'ds_breaches_7d',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_breaches_7d', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_tokens_today'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 36, y: 0 },
                    componentProps: {
                        headerTitle: 'Tokens metered today',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2086130_aict_audit_log',
                                filterQuery: 'sys_created_onONToday@javascript:gs.beginningOfToday()@javascript:gs.endOfToday()',
                                id: 'ds_tokens_today',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_tokens_today', aggregateFunction: 'SUM', field: 'total_tokens', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_breaches_over_time'],
                    component: 'column',
                    width: 32,
                    height: 14,
                    position: { x: 0, y: 6 },
                    componentProps: {
                        headerTitle: 'Barrier violations per day (30 days)',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_audit_log', filterQuery: 'violation_typeINmnpi_wall_breach,restricted_ticker^sys_created_onONLast 30 days@javascript:gs.beginningOfLast30Days()@javascript:gs.endOfToday()', id: 'ds_breach_trend' }],
                        metrics: [{ dataSource: 'ds_breach_trend', aggregateFunction: 'COUNT', axisId: 'primary', id: 'metric_breach_trend' }],
                        trendBy: { trendByFrequency: 'date', trendByFields: [{ field: 'sys_created_on', metric: 'metric_breach_trend' }] },
                        showLegend: false,
                    },
                },
                {
                    $id: Now.ID['dw_detection_methods'],
                    component: 'donut',
                    width: 16,
                    height: 14,
                    position: { x: 32, y: 6 },
                    componentProps: {
                        headerTitle: 'Detection method mix (30 days)',
                        description: 'Every restricted-list match, including watch-list and low-confidence flags',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_audit_log', filterQuery: 'match_method!=none^sys_created_onONLast 30 days@javascript:gs.beginningOfLast30Days()@javascript:gs.endOfToday()', id: 'ds_methods' }],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_methods', groupByField: 'match_method', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_methods', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        showLegend: true,
                    },
                },
                {
                    $id: Now.ID['dw_top_offenders'],
                    component: 'horizontal-bar',
                    width: 24,
                    height: 14,
                    position: { x: 0, y: 20 },
                    componentProps: {
                        headerTitle: 'Top offending agents (30 days)',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_audit_log', filterQuery: 'violation_typeINmnpi_wall_breach,restricted_ticker^sys_created_onONLast 30 days@javascript:gs.beginningOfLast30Days()@javascript:gs.endOfToday()', id: 'ds_offenders' }],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_offenders', groupByField: 'agent', isChoice: false }],
                                maxNumberOfGroups: 10,
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_offenders', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        showLegend: false,
                        enableDrilldown: true,
                    },
                },
                {
                    $id: Now.ID['dw_token_spend'],
                    component: 'horizontal-bar',
                    width: 24,
                    height: 14,
                    position: { x: 24, y: 20 },
                    componentProps: {
                        headerTitle: 'Token spend per agent (30 days)',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_audit_log', filterQuery: 'total_tokens>0^sys_created_onONLast 30 days@javascript:gs.beginningOfLast30Days()@javascript:gs.endOfToday()', id: 'ds_spend' }],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_spend', groupByField: 'agent', isChoice: false }],
                                maxNumberOfGroups: 10,
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_spend', aggregateFunction: 'SUM', field: 'total_tokens', axisId: 'primary' }],
                        showLegend: false,
                    },
                },
            ],
        },
        {
            $id: Now.ID['dashboard_tab_tuning'],
            name: 'Triage and tuning',
            widgets: [
                {
                    $id: Now.ID['dw_pending_triage'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 0, y: 0 },
                    componentProps: {
                        headerTitle: 'Cases awaiting triage',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'active=true^triage_outcome=pending', id: 'ds_pending' }],
                        metrics: [{ dataSource: 'ds_pending', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_escalated'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 12, y: 0 },
                    componentProps: {
                        headerTitle: 'Escalated, still open',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'active=true^triage_outcome=escalated', id: 'ds_escalated' }],
                        metrics: [{ dataSource: 'ds_escalated', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_confirmed_30d'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 24, y: 0 },
                    componentProps: {
                        headerTitle: 'Confirmed breaches (30 days)',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'triage_outcome=confirmed^sys_created_onONLast 30 days@javascript:gs.beginningOfLast30Days()@javascript:gs.endOfToday()', id: 'ds_confirmed' }],
                        metrics: [{ dataSource: 'ds_confirmed', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_false_positives_30d'],
                    component: 'single-score',
                    width: 12,
                    height: 6,
                    position: { x: 36, y: 0 },
                    componentProps: {
                        headerTitle: 'False positives (30 days)',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'triage_outcome=false_positive^sys_created_onONLast 30 days@javascript:gs.beginningOfLast30Days()@javascript:gs.endOfToday()', id: 'ds_fp' }],
                        metrics: [{ dataSource: 'ds_fp', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_outcome_by_method'],
                    component: 'heatmap',
                    width: 32,
                    height: 14,
                    position: { x: 0, y: 6 },
                    componentProps: {
                        headerTitle: 'Triage outcome by match method',
                        description: 'A method with many false positives is a candidate for a higher block threshold or tighter descriptors',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'triage_outcome!=pending', id: 'ds_outcome_method' }],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_outcome_method', groupByField: 'match_method', isChoice: true },
                                    { dataSource: 'ds_outcome_method', groupByField: 'triage_outcome', isChoice: true },
                                ],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_outcome_method', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                },
                {
                    $id: Now.ID['dw_dismissal_reasons'],
                    component: 'vertical-bar',
                    width: 16,
                    height: 14,
                    position: { x: 32, y: 6 },
                    componentProps: {
                        headerTitle: 'Why cases were dismissed',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_breach_case', filterQuery: 'triage_outcome=false_positive', id: 'ds_dismissals' }],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_dismissals', groupByField: 'dismissal_reason', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_dismissals', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        showLegend: false,
                    },
                },
                {
                    $id: Now.ID['dw_crossings_by_state'],
                    component: 'donut',
                    width: 16,
                    height: 14,
                    position: { x: 0, y: 20 },
                    componentProps: {
                        headerTitle: 'Wall-crossings by state',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_2086130_aict_wall_crossing', filterQuery: '', id: 'ds_crossings' }],
                        groupBy: [
                            {
                                groupBy: [{ dataSource: 'ds_crossings', groupByField: 'state', isChoice: true }],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_crossings', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        showLegend: true,
                    },
                },
            ],
        },
    ],
})
