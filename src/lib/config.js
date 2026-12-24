export const PHONE = '13784884521';
export const PHONE_DISPLAY = '137-8488-4521';
export const BRAND_NAME = '枣强门壹修';
export const SERVICE_RESPONSE_TEXT = '通常约30分钟响应';
export const SERVICE_RESPONSE_NOTE = '实际响应及到达时间以距离和当时工单为准';
export const SERVICE_PROMISES = ['价格透明', '不修不收费'];
export const HOME_FAQ_SLUGS = [
  'phone-app-433mhz-roller-door',
  'roller-door-obstacle-damage',
  'roller-door-obstacle-motor-spinning',
  'roller-door-controller-plug-mistakes',
  'roller-door-motor-brake-freezing',
  'roller-door-backup-power',
  'roller-door-limit-adjustment-not-working',
  'roller-door-limit-adjustment',
  'remote-copy-code-guide',
  'remote-button-reversed',
  'door-stuck',
  'motor-humming',
  'auto-rebound',
];
export const DOUYIN_URL = 'https://www.douyin.com/user/MS4wLjABAAAAvm4675WrByGA48-Jjs0IMBvTvcE6clOozEzRYH8ENsE?from_tab_name=main';

export const douyinProfile = {
  accountName: BRAND_NAME,
  douyinId: '78035798381',
  works: '90+',
  fans: '1400+',
  likes: '3300+',
};

export const douyinTopics = [
  {
    title: '真实维修现场',
    desc: '持续更新枣强本地卷帘门、防盗门、电动推拉门、伸缩门、道闸杆等真实上门维修记录。',
  },
  {
    title: '常见故障排查',
    desc: '覆盖卷帘门上升不到位、下降留缝、门体卡住、电机异响、车库门误开等高频问题。',
  },
  {
    title: '实用操作技巧',
    desc: '包括学习码和对拷遥控配对、旧码清除、换锁维修、门体日常保养等家用场景内容。',
  },
];

// 真实上门维修记录（按日期倒序，最新在前）。
// 已剔除金额与客户来源，仅保留门类、地点、故障与处理。
// 文案按“故障现象 → 判断 → 处理”改写，方便客户阅读。
// 地点命名规范与添加流程见：docs/添加维修案例说明.md（添加前须检索已有小区名，避免拆成多个导航项）
export const repairCases = [
  // —— 2026-08-31 ~ 09-26 ——
  {
    date: '2026-09-26',
    tag: '道闸杆',
    location: '新祥小区',
    title: '道闸主板电容烧毁更换',
    slug: 'xinxiang-barrier-board',
    published: '2026-12-24',
    serviceSlug: 'barrier-gate-repair',
    notes: [
      {
        title: '杆不动，先分清车辆识别和道闸动作',
        text: '这次现场查到损坏的部件在道闸主板上。小区入口还有另一种常见情况，车辆到达后屏幕没有识别出车牌。两种情况在司机看来都是杆没抬起来，报给物业时最好把屏幕提示和杆的动作分开说。',
      },
      {
        title: '两个元件损坏，为什么没换整套道闸？',
        text: '新祥小区这次只更换了主板上确认损坏的两颗电容，原设备恢复启停。其他道闸即使症状相同，也要先检查控制信号、供电、板件和传动部分，再决定能否单独维修。',
      },
    ],
    safetyTitle: '车辆还在杆下，现场先做什么？',
    safetyText: '提醒值守人员暂停该车道通行，引导后车改道。不要用手抬杆，也别让人站在杆下配合试机。可以记录出入口方向、设备提示和发生时间。',
    desc: '新祥小区东区反映道闸无法正常起落。上门检查为主板两颗电容烧毁，单独更换电容后道闸恢复启停。',
  },
  {
    date: '2026-09-26',
    tag: '车间大门',
    location: '汇纳输送机械厂',
    title: '铲车顶门后门片脱落固定',
    desc: '厂区反映车间大门被铲车顶住后门片掉落近半。现场将掉落门片复位固定，检查门体运行后恢复正常开关。',
  },
  {
    date: '2026-09-25',
    tag: '控制器',
    location: '民学小区',
    title: '车库门控制器只能降不能升更换',
    desc: '业主反映车库门只能下降、无法上升。检查为电压不稳导致控制器内部烧毁，更换控制器并调试后升降恢复正常。',
  },
  {
    date: '2026-09-22',
    tag: '车间大门',
    location: '枣强食品厂',
    title: '车间门安装不正卡住后回正固定',
    desc: '火车站南食品厂反映车间门卡住、门体偏斜。现场确认为安装不正并被障碍顶斜，回正门体并紧固螺丝后开关恢复顺畅。',
  },
  {
    date: '2026-09-22',
    tag: '车库门',
    location: '佳润花园小区',
    title: '车库门限位漂移重新标定',
    desc: '业主反映车库门启停位置不准。检查为长期使用导致限位偏移，重新调整限位后行程归位、启停正常。',
  },
  {
    date: '2026-09-21',
    tag: '车库门',
    location: '丽景新城',
    title: '车库门下落卡住调限位并固定门轴',
    desc: '业主反映车库门下落时卡住电车。上门清理障碍、调整限位，并将脱落门轴重新固定，门体升降恢复正常。',
  },
  {
    date: '2026-09-20',
    tag: '工业卷帘门',
    location: '欧意集团',
    title: '工业卷帘门限位调乱后恢复',
    desc: '厂区自行调整限位后无法恢复。上门重新标定工业卷帘门上下限位，门体启停归位正常。',
  },
  {
    date: '2026-09-20',
    tag: '工业卷帘门',
    location: '三阳集团',
    title: '工业外挂电机配件损坏更换',
    desc: '厂区反映车间工业卷帘门外挂电机配件损坏、无法正常运行。现场更换适配旧电机配件并调试，大门恢复升降。',
  },
  {
    date: '2026-09-19',
    tag: '车库门',
    location: '滨河国际小区',
    title: '车库门被挡后拆罩调整限位',
    desc: '业主反映车库门被障碍挡住后行程异常。上门拆开罩壳检查限位器，排除障碍并重新调整限位，启停恢复正常。',
  },
  {
    date: '2026-09-18',
    tag: '车库门',
    location: '贵和上城小区',
    title: '车库门被电车挡住后调整限位',
    desc: '业主反映车库门被电车挡住后行程不准。现场清理障碍并重新调节限位行程，门体启停归位正常。',
  },
  {
    date: '2026-09-16',
    tag: '电机更换',
    location: '新祥小区',
    title: '车库门电机损坏更换',
    desc: '业主反映车库门电机无法使用。现场确认电机已失效，更换新电机并调试到位后，升降恢复正常。',
  },
  {
    date: '2026-09-12',
    tag: '车间大门',
    location: '欧意集团',
    title: '车间大门被叉车顶出槽复位',
    desc: '厂区反映车间大门被叉车顶住后出槽。上门将门体重新归位入槽，无需调整限位，开关恢复正常。',
  },
  {
    date: '2026-09-12',
    tag: '车库门',
    location: '新祥小区',
    title: '车库门两侧导轨损坏更换',
    slug: 'xinxiang-garage-guides',
    published: '2026-12-24',
    serviceSlug: 'garage-door-repair',
    relatedFaqs: [
      { href: '/faq/rail-rust', label: '导轨生锈和变形，哪些情况需要换轨？' },
      { href: '/faq/door-stuck', label: '门卡在半空，先做什么？' },
    ],
    notes: [
      {
        title: '为什么换完导轨还要校准？',
        text: '这扇车库门的两侧导轨都受损，门体沿着轨道走时受到阻碍。换上新轨道后，还要让两边的间距和走向适合原门体。只看一边装得直，不能判断整扇门上下走得顺不顺。',
      },
      {
        title: '同样卡门，另一户处理的是轴承',
        text: '东城雅郡另有一扇车库门，卡门时伴随异响、两边高度不一致。那次检查发现轴承损坏，更换并调平后运行平稳。判断是否要换轨道，要结合损坏位置和门轴状态。',
      },
    ],
    safetyTitle: '门边变形，拍哪里能说明问题？',
    safetyText: '在门外安全位置拍下两侧门边、底部和地面的相对位置。再说明之前有没有碰撞、刮擦声集中在哪一侧。不用把门开到损坏处演示。',
    desc: '业主反映车库门边导轨损坏、运行受阻。现场更换两侧门边导轨并校准，门体升降恢复顺畅。',
  },
  {
    date: '2026-09-10',
    tag: '弹簧',
    location: '新祥小区',
    title: '手动卷帘门弹簧折断焊接重固定',
    desc: '业主反映手动卷帘门簧折断、无法正常收放。现场对折断弹簧焊接重握圈并重新固定，门体收放恢复正常。',
  },
  {
    date: '2026-09-08',
    tag: '门市门',
    location: '张曙光卫生室',
    title: '门市外挂电机轴脱落固定并接链截片',
    desc: '门市反映外挂电机轴脱落，卷帘门卡住玻璃门上方。现场固定轴承与电机、接好链条并截齐门片，门体恢复升降。',
  },
  {
    date: '2026-09-07',
    tag: '车库门',
    location: '富丽小区',
    title: '车库门卡住致机头损坏电机空转',
    desc: '业主反映车库门卡住后电机里面转、外面不转、门体不动。检查为门体受阻导致机头卡坏，现场维修机头后启停恢复正常。',
  },
  {
    date: '2026-09-07',
    tag: '车库门',
    location: '东城雅郡',
    title: '车库门轴承损坏两侧高度不一卡门',
    desc: '业主反映车库门异响、两侧高度不一致并卡门。检查为轴承损坏，更换轴承并调平后门体运行平稳。',
  },
  {
    date: '2026-09-06',
    tag: '车库门',
    location: '帝景城',
    title: '车库门被挡后门轴脱落复位',
    desc: '业主反映车库门被车挡住后掉落、门轴脱离。上门重新固定门轴并检查运行轨迹，门体升降恢复正常。',
  },
  {
    date: '2026-09-05',
    tag: '电机更换',
    location: '花园新区',
    title: '车库门电机无反应更换新电机',
    desc: '业主反映车库门电机完全没反应。现场确认原电机失效，更换新电机并调试后，升降恢复正常。',
  },
  {
    date: '2026-09-04',
    tag: '车间大门',
    location: '东坡厂',
    title: '车间卷帘门更换门板',
    desc: '厂区反映车间卷帘门门板损坏需更换。上门更换车间门板并调试运行，大门恢复正常启闭。',
  },
  {
    date: '2026-09-04',
    tag: '电机更换',
    location: '富力城小区',
    title: '车库门换旧电机并更换轴承',
    desc: '业主反映车库门运行异常。现场更换可用旧电机并同步更换轴承，调试后升降平稳恢复正常。',
  },
  {
    date: '2026-09-03',
    tag: '车库门',
    location: '城市花园小区',
    title: '车库门卡住脱节复位',
    desc: '业主反映车库门被障碍挡住后脱节。上门清理障碍并将门体重新衔接归位，开关恢复正常。',
  },
  {
    date: '2026-09-03',
    tag: '新装',
    location: '幸福里小区',
    title: '车库电动卷帘门安装调试',
    desc: '幸福里小区车库需安装电动卷帘门。现场完成安装、接线与行程调试，启停到位后交付使用。',
  },
  {
    date: '2026-09-02',
    tag: '伸缩门',
    location: '第四中学',
    title: '伸缩门跑偏更换电机行走轮',
    desc: '学校反映伸缩门行走不直、跑偏。现场更换电机四个行走轮并校准轨道，伸缩运行恢复顺畅。',
  },
  {
    date: '2026-09-01',
    tag: '车间大门',
    location: '河北驹王',
    title: '车间大门荷叶损坏更换复位',
    desc: '厂区反映车间大门被障碍挡住、荷叶损坏。现场更换损坏荷叶并清理障碍，大门开关恢复正常。',
  },
  {
    date: '2026-08-31',
    tag: '电机更换',
    location: '第四小学',
    title: '对开门电机换控制器后门锁不上处理',
    desc: '学校反映对开门电机故障。现场更换控制器后出现门锁不上，继续排查并处理好锁闭联动，门体启闭恢复正常。',
  },
  // —— 2026-08-29 ——
  {
    slug: 'zaoqiang-fourth-school-retractable-gate',
    seoTitle: '枣强第四中学伸缩门跑偏维修｜枣强门壹修',
    serviceSlug: 'retractable-gate-repair',
    featured: true,
    badges: ['新案例', '图文实拍'],
    date: '2026-08-29',
    published: '2026-10-12',
    updated: '2026-10-12',
    tag: '伸缩门',
    location: '枣强第四中学',
    title: '枣强第四中学伸缩门行走跑偏，更换电子元件修复',
    desc: '枣强第四中学客户反映，伸缩门走不直线，使用过程中门体逐渐变歪。门壹修上门处理，更换相关电子元件后，修复了伸缩门行走跑偏的问题，恢复正常使用。',
    customerReportTitle: '“走不直线，用着用着就变歪”',
    customerReport:
      '客户反馈学校伸缩门在使用过程中不能保持直线行走，开关门时逐渐出现偏斜。门体运行路线不稳定，影响校门日常使用，需要上门检查维修。',
    inspectionTitle: '针对伸缩门行走跑偏进行检查',
    inspection:
      '现场围绕门体行走偏斜的问题进行检查，打开伸缩门机头，查看内部设备。本次维修针对相关电子元件进行处理，现场照片记录了机头内部与维修过程。',
    repairTitle: '更换相关电子元件',
    repairProcess:
      '根据现场检查情况，更换伸缩门内的相关电子元件，处理运行中逐渐跑偏的问题。本次维修保留原有伸缩门门体，通过元件更换完成修复。',
    resultTitle: '行走跑偏问题修复，恢复正常使用',
    result:
      '更换电子元件后，客户反馈的“走不直线、用着用着就变歪”问题得到解决，枣强第四中学伸缩门恢复正常使用。',
    galleryTitle: '学校伸缩门与现场维修实拍',
    heroImageFit: 'contain',
    safetyTitle: '伸缩门行走跑偏时如何处理？',
    safetyText:
      '发现门体明显偏斜时，先停止运行，让行人与车辆避开门体移动范围。不要在通电运行时用手扶正门体或伸手进入机头；可记录跑偏现象，联系维修人员检查后再处理。',
    serviceName: '枣强学校伸缩门上门维修',
    serviceType: '伸缩门跑偏维修',
    douyinUrl: 'https://v.douyin.com/bMj94kaUFO8/',
    images: [
      {
        src: '/images/cases/zaoqiang-fourth-school-retractable-gate/gate-overview.webp',
        alt: '枣强第四中学伸缩门门体与打开检修口的机头',
      },
      {
        src: '/images/cases/zaoqiang-fourth-school-retractable-gate/onsite-repair.webp',
        alt: '维修人员在枣强第四中学现场检修伸缩门机头内部设备',
      },
      {
        src: '/images/cases/zaoqiang-fourth-school-retractable-gate/drive-compartment.webp',
        alt: '打开检修口后可见的伸缩门内部设备',
      },
      {
        src: '/images/cases/zaoqiang-fourth-school-retractable-gate/school-entrance.webp',
        alt: '枣强第四中学校门处的伸缩门与现场环境',
      },
    ],
  },
  // —— 2026-08-23 ——
  {
    slug: 'courtyard-sliding-gate-motor-repair',
    seoTitle: '枣强庭院平移门电机拆修记录｜枣强门壹修',
    relatedCase: 'hualian-south-industrial-roller-door',
    featured: true,
    badges: ['新案例', '图文实拍'],
    date: '2026-08-23',
    published: '2026-09-21',
    updated: '2026-09-21',
    tag: '庭院平移门',
    location: '枣强火车货站附近',
    title: '庭院平移门电机内部珠子脱落，拆机修理并更换零件',
    desc: '2026年8月23日，在枣强火车货站附近的一处农村私人住宅庭院，维修链条传动平移门。电机内部珠子脱落，现场拆开电机进行内部修理，并更换相关零件，完成本次电机维修。',
    customerReportTitle: '农村住宅庭院平移门需要维修',
    customerReport:
      '这次维修的是农村私人住宅大院的平移门，地点位于枣强火车货站附近。客户的庭院门电机需要修理，门壹修上门处理，现场照片记录了门体、驱动电机与拆修过程。',
    inspectionTitle: '电机内部珠子脱落，需要拆机处理',
    inspection:
      '本次维修发现电机内部有珠子脱落，处理重点在电机内部。拆开电机后，对相关内部零件进行修理和更换，解决此次内部零件脱落的问题。',
    repairTitle: '拆开电机，修理内部并更换零件',
    repairProcess:
      '现场拆开平移门电机，针对内部珠子脱落的问题进行修理，并更换相关电机零件。本次采用维修原电机的方式处理，保留原有庭院平移门与链条传动结构。',
    resultTitle: '完成原电机的内部维修',
    result:
      '本次完成了庭院平移门电机的拆修和零件更换。该门采用链条传动，是一种造价较低、适用于庭院大门的方案；选用时还需结合门体重量、开门空间及日常使用频率。',
    galleryTitle: '庭院平移门电机拆修实拍',
    heroImageFit: 'contain',
    safetyTitle: '庭院平移门电机异常时怎么办？',
    safetyText:
      '发现电机异响、门体卡顿或内部零件脱落时，应停止反复启闭，断电后联系维修人员检查。检查和维修期间，让人员远离门体移动范围及链条传动部位，不要伸手触碰或强行推拉门体。',
    serviceName: '枣强庭院平移门电机上门维修',
    serviceType: '庭院平移门电机维修',
    douyinUrl: 'https://v.douyin.com/UBMXlEE39X8/',
    images: [
      {
        src: '/images/cases/courtyard-sliding-gate-motor-repair/onsite-repair.webp',
        alt: '枣强火车货站附近农村住宅庭院，师傅现场拆修平移门电机',
      },
      {
        src: '/images/cases/courtyard-sliding-gate-motor-repair/motor-opened.webp',
        alt: '庭院平移门拆开外壳后的电机与内部结构',
      },
      {
        src: '/images/cases/courtyard-sliding-gate-motor-repair/motor-and-drive.webp',
        alt: '庭院平移门电机及门体旁的传动部位',
      },
      {
        src: '/images/cases/courtyard-sliding-gate-motor-repair/gate-overview.webp',
        alt: '农村私人住宅庭院平移门门体与地面轨道',
      },
    ],
  },
  // —— 2026-07-20 ~ 07-26 ——
  {
    slug: 'xintiandi-underground-garage-tubular-motor',
    serviceSlug: 'garage-door-repair',
    updated: '2026-12-24',
    relatedFaqs: [
      { href: '/faq/remote-failure', label: '遥控器按了没反应，怎么区分遥控器和门机故障？' },
      { href: '/faq/motor-humming', label: '如果能听见嗡嗡声，电机为什么不转？' },
    ],
    featured: true,
    badges: ['新案例', '图文实拍'],
    date: '2026-07-26',
    tag: '管状电机',
    location: '新天地',
    title: '地下车库卷帘门无反应，更换管状电机',
    desc: '新天地地下车库用户反映卷帘门操作后没有反应。上门检查确认原管状电机损坏，拆换适配电机并重新接线、调整上下行程，多次测试后卷帘门恢复正常启停。',
    customerReportTitle: '操作后卷帘门没有反应',
    customerReport:
      '用户反馈地下车库卷帘门突然没反应，按下控制后门体没有升降动作，影响车辆正常进出，希望尽快上门排查处理。',
    inspectionTitle: '确认原管状电机已经损坏',
    inspection:
      '现场检查卷帘门的供电、控制与驱动状态后，确认原管状电机损坏，无法继续带动卷轴和门体运行，需要更换适配的新电机。',
    repairTitle: '更换管状电机并重新设定行程',
    repairProcess:
      '拆开卷帘门传动部位并取出旧管状电机，更换并固定适配的新电机，完成线路连接；随后重新调整上、下行程位置，并反复进行升降与停止测试。',
    resultTitle: '地下车库卷帘门恢复正常启停',
    result:
      '更换和调试完成后，卷帘门可以正常响应控制，上升、下降和停止位置准确，现场交付用户使用。',
    galleryTitle: '管状电机与现场更换过程',
    safetyTitle: '卷帘门完全没反应时怎么处理？',
    safetyText:
      '可先确认车库是否正常供电、遥控器或墙壁开关是否有明显异常。若门体仍无动作，不要反复通电或自行拆卸卷轴；管状电机安装在门轴内部，应由专业人员现场检测后再维修或更换。',
    serviceName: '枣强地下车库卷帘门管状电机更换',
    serviceType: '车库卷帘门管状电机维修',
    douyinUrl: 'https://v.douyin.com/zyMRwnGMVN0/',
    images: [
      {
        src: '/images/cases/xintiandi-underground-garage-tubular-motor/xintiandi-entrance.webp',
        alt: '枣强新天地地下车库卷帘门上门维修地点',
      },
      {
        src: '/images/cases/xintiandi-underground-garage-tubular-motor/tubular-motor.webp',
        alt: '地下车库卷帘门待更换的管状电机',
      },
      {
        src: '/images/cases/xintiandi-underground-garage-tubular-motor/motor-installation.webp',
        alt: `${BRAND_NAME}师傅现场安装卷帘门管状电机`,
      },
      {
        src: '/images/cases/xintiandi-underground-garage-tubular-motor/repaired-door.webp',
        alt: '新天地地下车库卷帘门维修完成效果',
      },
    ],
  },
  // —— 2026-07-13 ~ 07-19 ——
  {
    date: '2026-07-17',
    tag: '车库门',
    location: '福瑞祥',
    title: '车库门轴承异响除锈保养',
    desc: '业主反映车库门运行异响、卡顿。上门检查为轴承磨损并有锈蚀，更换轴承并除锈润滑后，门体升降平稳无异响。',
  },
  {
    date: '2026-07-16',
    tag: '电机更换',
    location: '福瑞祥',
    title: '车库门电机突然不转更换',
    desc: '业主反映车库门电机突然损坏、无法运行。现场确认电机已失效，更换电机并调试到位后，车库门升降恢复正常。',
  },
  {
    date: '2026-07-15',
    tag: '换锁',
    location: '新广小区',
    title: '手动车库门锁无钥匙更换',
    desc: '业主反映手动车库门锁原钥匙丢失、无法正常开锁。上门更换适配锁具并调试，门锁开合恢复正常。',
  },
  {
    date: '2026-07-14',
    tag: '控制器',
    location: '帝景城',
    title: '车库门控制器烧毁更换',
    desc: '业主反映车库门按了没反应。检查为控制器烧毁，更换控制器并接线调试后，遥控与启停恢复正常。',
  },
  {
    date: '2026-07-14',
    tag: '门市门',
    location: '材料街',
    title: '门市卷帘门弹簧折断更换',
    slug: 'cailiaojie-manual-spring',
    published: '2026-12-24',
    serviceSlug: 'roller-door-repair',
    relatedFaqs: [
      { href: '/faq/spring-broken', label: '弹簧断了为什么不能自己拆？' },
    ],
    notes: [
      {
        title: '拉不动的门，弹力去了哪儿？',
        text: '材料街店主反映卷帘门失去弹力，现场确认弹簧已经折断。平时开门时，弹簧能分担一部分门帘重量，失去助力后，原来能轻松拉起的门就会变得很沉。',
      },
      {
        title: '换好弹簧后还要看什么？',
        text: '这次更换新簧后又调整了门体平衡，收放才恢复轻便。检修这类手动门，既要看拉起时费不费力，也要留意放下时会不会突然加快、两头是否平齐。',
      },
    ],
    safetyTitle: '门市要营业，能先找人把门抬起来吗？',
    safetyText: '不要多人硬抬或在门下临时支撑。先隔开门口，改走其他安全通道。告诉师傅门现在离地多高、能否从其他入口接近门内侧。',
    desc: '店主反映门市卷帘门拉不动、弹力失效。现场判断为弹簧折断，更换新簧并调平衡后，门体收放轻便顺畅。',
  },
  {
    date: '2026-07-13',
    tag: '车库门',
    location: '东瑞小区',
    title: '车库门被卡住调整限位',
    desc: '业主反映车库门升降异常、运行受阻。现场查为门体被卡住导致行程不准，清理障碍并重新调整限位后，启停归位正常。',
  },
  // —— 2026-07-06 ~ 07-12 ——
  {
    date: '2026-07-10',
    tag: '肯德基门',
    location: '恒大小区',
    title: '肯德基门轴承脱落重装',
    desc: '业主反映肯德基门开关异常、门体不稳。检查为底部轴承脱落，卸门重新安装轴承并校准后，门体开合顺畅。',
  },
  {
    date: '2026-07-10',
    tag: '控制器',
    location: '佳润花园小区',
    title: '车库门遥控没反应修控制器',
    slug: 'jiarun-garage-controller-fuse',
    published: '2026-12-24',
    serviceSlug: 'remote-control-repair',
    relatedCase: 'xintiandi-underground-garage-tubular-motor',
    relatedFaqs: [
      { href: '/faq/remote-failure', label: '只有一把遥控器失灵，先查什么？' },
    ],
    notes: [
      {
        title: '为什么按遥控器没反应，查到了控制盒？',
        text: '遥控器负责发出指令，接收和控制部分还需要正常供电。这次检修发现控制器保险已经烧断，检测线路并更换保险后，遥控和车库门恢复正常。',
      },
      {
        title: '同样没反应，什么时候才需要换电机？',
        text: '新天地地下车库的另一扇门也没有升降动作，师傅检查供电、控制和驱动状态后才确认管状电机损坏。能否保留原电机，取决于故障究竟出在哪一段。',
      },
    ],
    safetyTitle: '发现保险烧断，可以自己接通吗？',
    safetyText: '不要自行开盖、短接保险或换用更大规格。报修时说明之前有没有跳闸、进水或焦味，以及其他遥控器和墙壁开关原来的反应。',
    desc: '业主反映按遥控车库门完全没反应。检查为控制器保险烧断，更换保险并检测线路后，遥控响应与门体运行恢复正常。',
  },
  {
    date: '2026-07-06',
    tag: '车间大门',
    location: '佳润花园小区',
    title: '小区库房门卡住上下不动复位',
    desc: '佳润花园小区库房反映卷帘门卡住、上不来下不去。现场查为门体脱出导槽，重新顺槽复位入槽后，开关恢复正常。',
  },
  {
    date: '2026-06-26',
    tag: '电机更换',
    location: '福星家园',
    title: '车库门电机损坏更换',
    desc: '业主反映车库门按了不动、电机不转。现场判断为原电机正常使用老化损坏，更换新电机后车库门升降恢复正常。',
  },
  {
    date: '2026-06-25',
    tag: '别墅大门',
    location: '烟草局小区',
    title: '别墅大门下沉开关费力',
    desc: '业主反映别墅大门下沉、开关费力。检查为地轴长期使用磨损致门体下沉，更换新地轴后门体恢复水平、开合顺畅。',
  },
  {
    date: '2026-06-24',
    tag: '车间大门',
    location: '东外环广汇水箱厂',
    title: '车间大门通电后异常反转',
    desc: '厂区反映车间大门通电后异常反转、停不下来。检查为外部变压器送错相序致三相电机反转，且该大门未装限位保护，纠正相序后大门恢复正常启停。',
  },
  {
    date: '2026-06-23',
    tag: '车库门',
    location: '东瑞小区',
    title: '车库门轴承磨损门轴脱落',
    desc: '业主反映车库门运行异响、门轴脱落。检查为轴承自然老化磨损致门轴单边脱落，更换两个新轴承后转动平稳、运行正常。',
  },
  {
    date: '2026-06-23',
    tag: '门市门',
    location: '新天地',
    title: '门市卷帘门被顶出槽',
    desc: '店主反映门市卷帘门卡住、跑偏出槽。上门查看发现门体下方被物品顶住致其脱出导槽，清理障碍后重新顺槽复位，开关恢复正常。',
  },
  {
    date: '2026-06-23',
    tag: '新装',
    location: '王常小区',
    title: '新装手动车库门',
    desc: '业主车库需新装一扇手动卷帘门。现场测量安装并调试到位，手动启停顺畅、限位准确。',
  },
  {
    date: '2026-06-20',
    tag: '车间大门',
    location: '胡仁屯村',
    title: '车间大门卡住推不动',
    desc: '业主反映车间大门突然卡死推不动。上门查看发现地面堆放的料桶顶住门体致其出槽，清理障碍后将门体重新归位入槽，开关恢复正常。',
  },
  {
    date: '2026-06-19',
    tag: '车库门',
    location: '福瑞小区',
    title: '卷帘门下落时顶出槽',
    desc: '业主反映卷帘门下落时卡顿、跑偏。现场查为门体下落过程中顶出导槽，重新顺槽复位并调整运行轨迹，下落顺畅无异响。',
  },
  {
    date: '2026-06-19',
    tag: '车库门',
    location: '裕华新区',
    title: '车库门升到一半突然失灵',
    desc: '业主反映车库门升到一半突然不动了。检查发现门体上升时线缆被缠折断电，重新接好线缆并固定走线，门体恢复升降。',
  },
  {
    date: '2026-06-18',
    tag: '电机更换',
    location: '东瑞小区',
    title: '车库门能升不能降',
    desc: '业主反映车库门能上去却下不来。现场判断为电机内部损坏（正常使用老化），更换中档电机后，上升下降均恢复正常。',
  },
  {
    date: '2026-06-18',
    tag: '车库门',
    location: '丽景澜湾',
    title: '车库门转动异响、抖动',
    desc: '业主反映车库门运行时异响明显、抖动。拆检发现三个轴承磨损老化，逐个更换新轴承后转动平稳无异响。',
  },
  {
    date: '2026-06-17',
    tag: '车库门',
    location: '丽景澜湾',
    title: '卷帘门下落顶出槽关不严',
    desc: '业主反映卷帘门关不严、底部跑偏。现场查为下落时顶出槽，调整限位后门体归位，关闭严丝合缝。',
  },
  {
    date: '2026-06-16',
    tag: '车库门',
    location: '康欣国际',
    title: '铺砖后车库门关不到位',
    slug: 'kangxin-garage-floor-level',
    published: '2026-12-24',
    serviceSlug: 'garage-door-repair',
    relatedFaqs: [
      { href: '/faq/auto-rebound', label: '碰地又升起来和留缝有什么区别？' },
      { href: '/faq/roller-door-limit-adjustment', label: '卷帘门的上下限位管什么？' },
    ],
    notes: [
      {
        title: '门没有换，为什么原来的位置不合适了？',
        text: '康欣国际这户刚铺过地板砖，地面比原来高了一截。门机仍按原来的行程启停，门底和新地面的相对位置已经改变。现场重新标定了上下限位，车库门恢复正常启停。',
      },
      {
        title: '装修后关不严，先看整条缝还是一头有缝',
        text: '一头已经着地、另一头还悬着，要同时看地面坡度、底梁和两侧导向。整扇门停住和触地后又上升，也要分开描述。这个案例只记录了铺砖后关不到位，不能把所有留缝都按相同办法处理。',
      },
    ],
    safetyTitle: '报修时怎样说清地面的变化？',
    safetyText: '说明最近铺的是整间车库还是门口一段，是否加过门槛或坡道。人在门侧安全位置拍清地面与门底即可，不要把手或尺子伸到门下。',
    desc: '业主刚铺完地板砖，地面抬高了一截，车库门按原限位关不到位。上门重新标定上下限位，门体启停归位正常。',
  },
  {
    date: '2026-06-16',
    tag: '车库门',
    location: '福祥小区',
    title: '车库门运行卡顿费力',
    desc: '业主反映车库门升降卡顿、发沉。拆检为轴承正常使用磨损，更换轴承后运行轻便顺畅。',
  },
  {
    date: '2026-06-14',
    tag: '门市门',
    location: '城市花园商业街',
    title: '门市卷帘门卡住收不进去',
    desc: '业主反映门市门卡住不动、行程跑偏收到了门体里面。现场重新调整行程限位，门体收放顺畅归位。',
  },
  {
    date: '2026-06-13',
    tag: '门市门',
    location: '马屯门市',
    title: '门市门一边高一边低',
    desc: '业主反映门市门歪斜、一边高一边低。检查为门轴水平失衡，拆下门轴重新调平安装，门体恢复水平、开合正常。',
  },
  {
    slug: 'hualian-south-industrial-roller-door',
    serviceSlug: 'roller-door-repair',
    updated: '2026-12-24',
    relatedFaqs: [
      { href: '/faq/roller-door-obstacle-motor-spinning', label: '门底顶住车后电机还在空转，怎么办？' },
      { href: '/faq/motor-humming', label: '电机只嗡嗡响、不转，和空转有什么区别？' },
    ],
    featured: true,
    badges: ['新案例', '图文实拍'],
    date: '2026-06-07',
    tag: '工业卷帘门',
    location: '枣强门市',
    title: '工业卷帘门点击空转、门体无反应',
    desc: '门市客户反映工业卷帘门点击后只听到设备空转，门体没有反应。上门检查确认传动链条折断，更换链条并调整松紧、反复调试后，卷帘门恢复正常升降。',
    customerReport:
      '客户反馈工业卷帘门突然没反应，点击控制后设备有空转声，但门体不上升也不下降，需要尽快恢复门市正常使用。',
    inspection:
      '现场检查电机与传动系统：控制信号和电机运转存在，但动力没有传递到门轴。继续检查后确认传动链条已经折断，这是电机空转、门体不动作的直接原因。',
    repairProcess:
      '拆检传动部位，更换适配的传动链条，重新调整链条松紧和运行状态；随后多次测试卷帘门上升、下降及停止位置，确认传动恢复稳定。',
    result:
      '维修调试完成后，工业卷帘门可以正常响应控制，升降顺畅，现场交付客户使用。',
    customerReportTitle: '点击后只有空转声，门体没有反应',
    inspectionTitle: '从控制、电机到传动机构逐项排查',
    repairTitle: '更换传动链条并重新调试',
    resultTitle: '卷帘门恢复正常升降',
    galleryTitle: '设备检查与维修过程',
    safetyTitle: '出现“电机响、门不动”时怎么处理？',
    safetyText:
      '先停止反复操作，避免电机持续空转或传动部件进一步受损。工业卷帘门门体较重，不建议自行拆卸电机、链条或门轴；可记录故障现象，并联系专业人员现场检查。',
    serviceName: '枣强工业卷帘门上门维修',
    serviceType: '工业卷帘门维修',
    images: [
      {
        src: '/images/cases/hualian-south-industrial-roller-door/door-overview.webp',
        alt: '枣强门市工业卷帘门现场检修全景',
      },
      {
        src: '/images/cases/hualian-south-industrial-roller-door/onsite-repair.webp',
        alt: `${BRAND_NAME}师傅在门市现场检修工业卷帘门`,
      },
      {
        src: '/images/cases/hualian-south-industrial-roller-door/motor-and-drive.webp',
        alt: '工业卷帘门电机与传动机构检查现场',
      },
      {
        src: '/images/cases/hualian-south-industrial-roller-door/chain-repair.webp',
        alt: '工业卷帘门传动链条维修过程',
      },
    ],
    douyinUrl: 'https://v.douyin.com/p4_xke7yvjM/',
  },
  {
    date: '2026-06-06',
    tag: '车库门',
    location: '林业局小区',
    title: '卷帘门下落太快、关不严',
    desc: '业主反映卷帘门下落过快、关不严实。检查为上方弹簧松弛失去平衡力，重新紧簧调整后，门体下落平稳、关闭到位。',
  },
  {
    date: '2026-06-04',
    tag: '车库门',
    location: '建牧佳苑',
    title: '车库门开过头跑出槽',
    desc: '业主反映车库门一开就跑偏。现场查为开过头冲出导槽，重新顺槽复位并提示注意行程，开关恢复正常。',
  },
  {
    date: '2026-06-03',
    tag: '车间大门',
    location: '富瑞玻璃钢厂',
    title: '车间大门被三轮撞出槽',
    desc: '厂区反映车间大门被三轮车撞后推不动。现场查为撞击致门体出槽，重新复位入槽并检查导轨，开关恢复顺畅。',
  },
  {
    date: '2026-06-02',
    tag: '车间大门',
    location: '恒润东厂',
    title: '车间大门突然停转',
    desc: '厂区反映车间大门通电后不动作。检查为 380V 通电致控制器烧毁，更换新控制器后大门恢复运行。',
  },
  {
    date: '2026-06-01',
    tag: '车库门',
    location: '多福公馆',
    title: '车库门被车撞后变形',
    desc: '业主倒车撞到车库门致合页损坏、门体变形。现场焊接修复合页并校正门体，开关恢复正常。',
  },
  {
    date: '2026-06-01',
    tag: '控制器',
    location: '花园新区',
    title: '车库门按了没反应',
    desc: '业主反映车库门遥控按了不动。检查为控制器连点烧毁、保险熔断，修复保险后控制器恢复正常响应。',
  },
  {
    date: '2026-06-01',
    tag: '伸缩门',
    location: '火车站货场',
    title: '电动伸缩门雨天突然停转',
    slug: 'freight-yard-gate-rain',
    published: '2026-12-24',
    serviceSlug: 'retractable-gate-repair',
    relatedCase: 'zaoqiang-fourth-school-retractable-gate',
    notes: [
      {
        title: '暴雨和停门的先后顺序有用吗？',
        text: '这次火车站货场的伸缩门在暴雨天突然停转，现场发现电机控制线路板进水烧毁。更换线路板后，伸缩门恢复运行。报修时说清是雨中停转，还是雨后第一次开门就没动，有助于确定检查重点。',
      },
      {
        title: '同样是伸缩门，完全停转和走偏怎么区分？',
        text: '停转时要了解机头有没有动作、现场有无积水和断电迹象。门还能走、越走越偏，则还要看轮子、行走路线和控制部分。枣强第四中学有一例走偏故障，处理的是机头内的电子元件。',
      },
    ],
    safetyTitle: '雨停了能不能重新送电试试？',
    safetyText: '外壳干了不能说明内部可以安全通电。怀疑进水时让人车远离机头和积水区域，暂停使用，由有资质的人员检查供电和设备后再恢复运行。',
    desc: '暴雨天货场电动伸缩门突然停转。现场检查为电机控制线路板进水烧毁，更换线路板后伸缩门恢复正常伸缩运行。',
  },
  {
    date: '2026-05-30',
    tag: '新装',
    location: '枣强三街',
    title: '原有车库无门、新装车库门',
    desc: '业主原车库没有门，需新装一扇。现场测量安装新车库门并调试到位，启停顺畅、限位准确。',
  },
  {
    date: '2026-05-29',
    tag: '卷帘门',
    location: '天天宾馆旁快餐店',
    title: '窗户卷帘门拉不动',
    desc: '店主反映窗户上的手动卷帘门拉不动。检查为门轴使用年限过长磨损卡滞，更换新门轴后卷帘收放顺畅。',
  },
  {
    date: '2026-05-29',
    tag: '电机更换',
    location: '东城雅郡',
    title: '卷帘门电机不转了',
    desc: '业主反映卷帘门按了不动、电机不转。现场判断为电机正常使用老化损坏，更换新电机后卷帘门升降恢复正常。',
  },
  {
    date: '2026-05-28',
    tag: '卷帘门',
    location: '杜烟村',
    title: '手动卷帘门拉不动、簧失效',
    desc: '业主反映手动卷帘门拉不动。检查为旧门拆下的弹簧自然老化失效、上门费力，更换新簧后卷帘升降轻便。',
  },
  {
    date: '2026-05-27',
    tag: '车库门',
    location: '住建局家属院',
    title: '车库门转动不平衡、发晃',
    desc: '业主反映车库门运行时发晃、不平衡。拆检为轴承自然老化磨损，更换轴承后转动平稳、运行安静。',
  },
  {
    date: '2026-05-27',
    tag: '车库门',
    location: '幸福里小区',
    title: '车库门歪斜、开关费力',
    desc: '业主反映车库门歪斜、开关很费劲。现场查为连接销子断裂致门轴单边脱落，更换销子并重新校准门轴，开关恢复正常。',
  },
  {
    date: '2026-05-25',
    tag: '门市门',
    location: '新天地',
    title: '门市门关不严、自动回弹',
    desc: '新天地店主反映门市门关不严、松手就回弹。检查为地簧使用寿命到期、零件老化，更换地簧零件后门体开合到位、定位正常。',
  },
];

export const detailedRepairCases = repairCases.filter((item) => item.slug);

export function getRepairCaseBySlug(slug) {
  return detailedRepairCases.find((item) => item.slug === slug);
}

export function groupRepairCasesByLocation(cases) {
  const groups = new Map();

  for (const item of cases) {
    const location = item.location || '其他';
    if (!groups.has(location)) groups.set(location, []);
    groups.get(location).push(item);
  }

  return [...groups.entries()]
    .map(([location, items]) => {
      const sortedItems = [...items].sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          String(b.date).localeCompare(String(a.date)),
      );

      return {
        location,
        id: `loc-${String(location).replace(/\s+/g, '')}`,
        items: sortedItems,
        count: sortedItems.length,
        featured: sortedItems.some((item) => item.featured),
      };
    })
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.count - a.count ||
        a.location.localeCompare(b.location, 'zh-CN'),
    );
}

// 页脚「服务覆盖」在县内乡镇之外单独列出，避免被写成「枣强县 + 衡水市区」
export const extraServiceAreas = ['衡水市区', '冀州区', '桃城区'];

export const serviceAreas = [
  '枣强县城',
  '大营镇',
  '恩察镇',
  '加会镇',
  '马屯镇',
  '肖张镇',
  '张秀屯镇',
  '新屯镇',
  '王均乡',
  '唐林镇',
  '王常乡',
];

export const services = [
  {
    icon: '🚪',
    title: '卷帘门维修安装',
    desc: '卷帘门电机异响、不转、限位失灵、帘片脱槽、导轨变形等故障现场维修，及新门安装调试。',
  },
  {
    icon: '🏭',
    title: '工业卷帘门维修安装',
    desc: '厂区、车间大型工业卷帘门安装与维修，处理门体卡住、下降留缝、电机无力等高频问题。',
  },
  {
    icon: '🚙',
    title: '车库门维修安装',
    desc: '地下车库和自建车库门安装维修，检查遥控无响应、升降卡顿、导轨损坏和关门不到位。',
  },
  {
    icon: '🏫',
    title: '电动伸缩门维修安装',
    desc: '学校、厂区和小区出入口伸缩门安装维修，检查机头停转、门体跑偏和行走受阻。',
  },
  {
    icon: '🍔',
    title: '门市肯德基门维修安装',
    desc: '门市、商铺肯德基门（铝合金平开门）安装维修，解决合页松动、闭门器失灵、门体下垂等问题。',
  },
  {
    icon: '🛡️',
    title: '防盗门安装维修',
    desc: '防盗门安装调试、锁具更换、门体变形修复，兼顾家庭与门市场景，兼顾安全与密封。',
  },
  {
    icon: '🔐',
    title: '智能锁安装',
    desc: '各类智能锁（指纹、密码、刷卡）安装与调试，含旧锁拆除、新锁开孔、联动设置。',
  },
  {
    icon: '🏘️',
    title: '小区门禁维修安装',
    desc: '小区单元门、闸机门禁系统安装维修，处理刷卡无反应、门常开、落锁异常等故障。',
  },
  {
    icon: '🧲',
    title: '磁吸锁维修',
    desc: '电磁锁（磁吸锁）吸力不足、常开不落锁、控制器失灵等故障排查与维修更换。',
  },
  {
    icon: '😊',
    title: '人脸识别维修安装',
    desc: '门禁、闸机人脸识别设备安装与维修，处理识别失败、设备离线、数据同步异常等问题。',
  },
  {
    icon: '🚧',
    title: '小区自抬杆维修安装',
    desc: '小区、停车场道闸自抬杆安装维修，处理杆体卡顿、起落不到位、限位失灵等故障。',
  },
  {
    icon: '🚗',
    title: '车牌识别维修安装',
    desc: '停车场车牌识别系统安装与维修，含相机调试、道闸联动、识别率优化及异常排查。',
  },
  {
    icon: '🏡',
    title: '农村自建房大门维修安装',
    desc: '农村自建房、庭院大门维修安装，处理门体变形、合页损坏、开关不畅等问题，上门服务。',
  },
];

// 首页只展示四组清晰的业务方向；完整服务清单仍由 services 提供给结构化数据。
export const HOME_SERVICE_GROUPS = [
  {
    title: '卷帘门与门体',
    items: ['卷帘门', '工业卷帘门', '车库门', '肯德基门', '防盗门', '农村大门'],
  },
  {
    title: '电机、遥控与控制',
    items: ['电机异响或不转', '遥控器与控制器', '限位与行程', '门体卡住或脱槽'],
  },
  {
    title: '门禁与锁具',
    items: ['智能锁', '磁吸锁', '人脸识别', '小区门禁'],
  },
  {
    title: '道闸与车辆出入',
    items: ['道闸自抬杆', '车牌识别', '电动伸缩门', '出入口联动设备'],
  },
];
