(() => {
  // src/client/locale/console-locale.js
  var consoleZh = {
    "nav.group.dev": "开发",
    "nav.group.cloud": "云端资源",
    "nav.functions": "后端服务",
    "nav.thirdParty": "三方服务",
    "nav.databases": "数据存储",
    "nav.files": "文件存储",
    "nav.secrets": "密钥库",
    "nav.repositories": "代码仓库",
    "nav.collapse": "收起导航",
    "nav.expand": "展开导航",
    "nav.switchModule": "切换功能模块",
    "nav.capabilitiesError": "部分云端模块状态读取失败",
    "nav.capabilitiesRetry": "重新检测",
    "nav.accountMenu": "账号菜单",
    "auth.signedOut": "未登录",
    "console.close": "关闭",
    "console.processing": "处理中…",
    "console.basicInfo": "基本信息",
    "console.usageTitle": "用量",
    "console.actionsCol": "操作",
    "console.searchBtn": "搜索",
    "console.ttl1h": "1 小时",
    "console.ttl7d": "7 天",
    "console.ttl30d": "30 天",
    "console.collapse": "收起",
    "console.expandTables": "展开表栏",
    "console.backToDir": "← 返回目录",
    "console.justNow": "刚刚",
    "console.minutesAgo": "分钟前",
    "console.hoursAgo": "小时前",
    "console.daysAgo": "天前",
    "console.requestFailed": "请求未完成，请稍后重试。",
    "console.noMatch": "没有匹配的结果。",
    "console.selectAllPage": "全选当前页",
    "console.sortedByName": "按名称排列",
    "console.sizeCol": "大小",
    "console.modifiedCol": "修改时间",
    "console.firstPage": "回到第一页",
    "console.nextPage": "下一页",
    "console.folderName": "文件夹名称",
    "console.savePath": "保存路径",
    "console.apiCol": "API",
    "console.providerCol": "供应商",
    "console.quotaCol": "周期额度",
    "console.priceCol": "默认换算",
    "console.docsCol": "文档",
    "console.engineLabel": "引擎",
    "console.currentBranch": "当前分支",
    "console.branchName": "分支名称",
    "console.autoDelete": "自动删除",
    "console.noAutoDelete": "不自动删除",
    "console.newBranchName": "新分支名称",
    "console.connectDb": "连接数据库",
    "console.cliConnect": "CLI 连接命令",
    "console.instanceTokens": "实例级访问凭据",
    "console.branchTokens": "分支访问凭据",
    "console.repoTokens": "仓库访问凭据",
    "console.createdState": "已创建",
    "console.noSecretMatch": "没有匹配的密钥。",
    "console.noSecretsYet": "当前密钥库暂无密钥。",
    "console.searchSecretPlaceholder": "搜索密钥名称",
    "console.secretValuePlaceholder": "输入密钥值",
    "console.enableFn": "启用后端服务",
    "console.disableFn": "停用后端服务",
    "console.enableDb": "启用数据库",
    "console.disableDb": "停用数据库",
    "console.enableRepo": "启用代码仓库",
    "console.disableRepo": "停用代码仓库",
    "console.sourceEdit": "源码编辑",
    "console.sourcePlaceholder": "点击上方文件加载源码…",
    "console.buildVersion": "版本",
    "console.buildArtifactSize": "制品大小",
    "console.buildSubmittedAt": "提交时间",
    "console.fnAddress": "后端服务地址",
    "console.readyAfterAssign": "实例就绪后分配",
    "console.emptyResp": "(空响应)",
    "console.commitVer": "版本",
    "console.commitMsg": "提交说明",
    "console.commitAuthor": "作者",
    "console.commitTime": "时间",
    "console.wakingRepo": "正在唤醒并读取仓库…",
    "console.back": "返回",
    "console.refresh": "刷新",
    "console.retry": "重试",
    "console.save": "保存",
    "console.saving": "保存中…",
    "console.cancel": "取消",
    "console.confirm": "确认",
    "console.delete": "删除",
    "console.deleting": "删除中…",
    "console.edit": "编辑信息",
    "console.create": "创建",
    "console.creating": "创建中…",
    "console.search": "搜索名称或编号",
    "console.clearFilter": "清除筛选",
    "console.allGroups": "全部分组",
    "console.ungrouped": "未分组",
    "console.allStates": "全部状态",
    "console.copy": "复制",
    "console.copied": "已复制",
    "console.show": "显示",
    "console.hide": "隐藏",
    "console.loading": "正在加载…",
    "console.openConsole": "前往 Console",
    "console.viewUsageConsole": "前往 Console 查看完整用量",
    "console.groupLabel": "分组",
    "console.notesLabel": "备注",
    "console.nameLabel": "名称",
    "console.statusLabel": "状态",
    "console.storageLabel": "存储用量",
    "console.computeLabel": "本周期算力",
    "console.updatedAtLabel": "更新时间",
    "console.createdAtLabel": "创建时间",
    "console.lastErrorLabel": "最近错误",
    "console.noNotes": "无备注",
    "console.none": "无",
    "console.enable": "启用",
    "console.disable": "停用",
    "console.tableView": "表格视图",
    "console.cardView": "卡片视图",
    "state.active": "运行中",
    "state.ready": "运行中",
    "state.sleeping": "休眠",
    "state.pending": "创建中",
    "state.failed": "异常",
    "state.unknown": "待确认",
    "state.disabled": "已停用",
    "state.adminBlocked": "管理员封禁",
    "state.deleting": "删除处理中",
    "dirty.title": "放弃未保存的更改？",
    "dirty.body": "当前页面有未保存的更改，离开或切换空间将放弃这些修改。",
    "dirty.confirm": "放弃更改并继续",
    "dirty.cancel": "继续编辑",
    "danger.typeNameHint": "请输入完整名称以确认删除",
    "danger.nameMismatch": "输入的名称与目标不一致",
    "tokens.title": "访问凭据",
    "tokens.create": "创建凭据",
    "tokens.empty": "暂无访问凭据",
    "tokens.name": "名称",
    "tokens.expires": "有效期",
    "tokens.status": "状态",
    "tokens.active": "有效",
    "tokens.revoked": "已撤销",
    "tokens.neverExpires": "永不过期",
    "tokens.revoke": "撤销",
    "tokens.revokeTitle": "撤销访问凭据",
    "tokens.revokeBody": "撤销后，使用此凭据的连接将立即失效。",
    "tokens.revokeConfirm": "撤销凭据",
    "tokens.createdTitle": "访问凭据已创建",
    "tokens.createdHint": "请立即复制保存，关闭窗口后将无法再次查看明文。",
    "metrics.title": "运行监控",
    "metrics.range.1h": "近 1 小时",
    "metrics.range.6h": "近 6 小时",
    "metrics.range.24h": "近 24 小时",
    "metrics.range.7d": "近 7 天",
    "metrics.empty": "当前时间范围暂无监控数据（可能存在采样延迟）",
    "metrics.zero": "当前周期测量值为 0",
    "metrics.error": "监控数据读取失败，请稍后重试",
    // 1. Functions
    "fn.title": "后端服务",
    "fn.subtitle": "管理当前空间的 Go 后端服务，支持源码编辑、构建发布与在线调试。",
    "fn.create": "创建后端服务",
    "fn.emptyTitle": "还没有后端服务",
    "fn.emptyHint": "创建后端服务后，可在这里编辑源码、发布版本并查看日志。",
    "fn.notFound": "后端服务不存在或已被删除",
    "fn.deleteBtn": "删除后端服务",
    "fn.deleteTitle": "删除后端服务",
    "fn.deleteBody": "删除后服务将停止运行且构建产物会被清除，此操作不可恢复。",
    "fn.deleteWithGit": "同时删除由该服务创建的关联源码仓库",
    "fn.sleep": "强制休眠",
    "fn.sleepDone": "已请求强制休眠，下次请求将自动唤醒。",
    "fn.tab.overview": "概览",
    "fn.tab.source": "源码",
    "fn.tab.builds": "构建",
    "fn.tab.config": "配置",
    "fn.tab.connection": "连接",
    "fn.tab.logsMetrics": "日志与监控",
    "fn.tab.invoke": "调用测试",
    "fn.publicTraffic": "公网流量",
    "fn.source.save": "保存更改",
    "fn.source.publish": "构建并发布",
    "fn.source.upToDate": "当前代码与已发布版本一致",
    "fn.source.dirtyHint": "存在未保存修改，请先保存后再构建",
    "fn.builds.published": "已发布版本",
    "fn.builds.running": "当前运行版本",
    "fn.builds.notPublished": "尚未发布",
    "fn.builds.sleeping": "未运行（休眠）",
    "fn.builds.nextWake": "下次唤醒更新",
    "fn.builds.viewLog": "查看日志",
    "fn.builds.deleteArtifact": "删除制品",
    "fn.builds.empty": "暂无构建记录",
    "fn.config.params": "参数列表",
    "fn.config.addParam": "添加参数",
    "fn.config.downloadParams": "下载参数配置",
    "fn.config.plain": "明文",
    "fn.config.secret": "密钥",
    "fn.config.saveParams": "保存参数",
    "fn.config.retryApply": "重试下发",
    "fn.config.cors": "跨域访问（CORS）",
    "fn.config.advanced": "高级配置",
    "fn.config.portHealth": "端口健康检查",
    "fn.config.maxReq": "最大并发请求数",
    "fn.config.maxConn": "最大连接数",
    "fn.logs.segmentLogs": "运行日志",
    "fn.logs.segmentMetrics": "监控",
    "fn.logs.recent30m": "最近 30 分钟",
    "fn.logs.custom": "自定义时间",
    "fn.logs.allStreams": "全部输出",
    "fn.logs.hint": "日志保留 7 天，按采集时间倒序展示（北京时间），查询不会唤醒后端服务。",
    "fn.logs.empty": "该时间范围内暂无日志",
    "fn.invoke.send": "发送请求",
    "fn.invoke.sending": "请求中…",
    "fn.invoke.authAccount": "当前账号临时凭证",
    "fn.invoke.authCustom": "自定义凭据",
    "fn.invoke.customToken": "访问凭据",
    "fn.invoke.response": "响应结果",
    "fn.invoke.truncated": "响应内容已截断展示",
    // 2. Databases
    "db.title": "数据存储",
    "db.subtitle": "管理当前空间的 SQLite 数据库实例、分支与在线查询。",
    "db.create": "创建数据库",
    "db.emptyTitle": "还没有数据库",
    "db.emptyHint": "创建数据库后，可在这里管理分支、访问凭据并执行 SQL 查询。",
    "db.notFound": "数据库不存在或已被删除",
    "db.deleteBtn": "删除数据库",
    "db.deleteTitle": "删除数据库",
    "db.deleteBody": "删除后数据库及所有分支数据将被永久清除，无法恢复。",
    "db.tab.overview": "概览",
    "db.tab.branches": "备份/分支",
    "db.tab.query": "数据查询",
    "db.tab.metrics": "监控",
    "db.tab.connection": "连接管理",
    "db.branch.root": "根分支",
    "db.branch.protected": "已保护",
    "db.branch.createChild": "创建子分支",
    "db.branch.rename": "重命名",
    "db.branch.reset": "重置分支",
    "db.branch.delete": "删除分支",
    "db.branch.select": "切换分支",
    "db.sql.run": "执行 SQL",
    "db.sql.cancel": "取消",
    "db.sql.tables": "数据表",
    "db.sql.noTables": "当前数据库暂无数据表，可在右侧执行建表语句。",
    "db.sql.placeholder": "输入 SQL 语句，按 Ctrl/Cmd + Enter 执行…",
    "db.sql.writeTitle": "确认执行写入 SQL？",
    "db.sql.writeBody": "检测到该语句可能修改或删除数据，请核对后执行。",
    "db.sql.writeConfirm": "执行 SQL",
    "db.sql.cancelledRead": "查询已取消。",
    "db.sql.unknownWrite": "执行结果未确认，请先查询核实数据状态，切勿直接重试。",
    "db.sql.emptyResult": "查询成功，返回 0 行。",
    "db.conn.accessAddress": "接入地址",
    "db.conn.branchAddress": "分支连接地址",
    // 3. Files
    "files.title": "文件存储",
    "files.subtitle": "管理当前空间的文件与文件夹，支持拖拽上传与在线预览。",
    "files.used": "文件存储用量",
    "files.remaining": "空间剩余存储",
    "files.sharedQuota": "与数据存储共用额度",
    "files.reserved": "正在上传预留",
    "files.root": "全部文件",
    "files.newFolder": "新建文件夹",
    "files.upload": "上传文件",
    "files.deleteSelected": "删除所选",
    "files.emptyTitle": "此文件夹为空",
    "files.emptyHint": "点击“上传文件”，或将文件拖到这里。",
    "files.dropHint": "松开鼠标上传到当前目录",
    "files.footerNote": "可将文件拖入当前目录 · 文件存储不占用实例名额。",
    "files.uploadTitle": "上传文件",
    "files.startUpload": "开始上传",
    "files.addMore": "添加文件",
    "files.conflictTitle": "该路径已存在同名文件",
    "files.conflictBody": "替换将先删除原文件再上传；若新文件上传失败，原文件无法恢复。",
    "files.confirmReplace": "确认替换",
    "files.checkResult": "检查上传结果",
    "files.tooLarge": "文件大小超过单次上传上限，无法上传。",
    "files.previewUnsupported": "暂不支持在线预览此文件，请下载后在本地查看。",
    "files.download": "下载文件",
    "files.deleteTitle": "确认删除所选项目？",
    "files.deleteConfirm": "删除所选",
    // 4. Third-Party Services
    "tp.title": "三方服务",
    "tp.subtitle": "开启空间可用的语音、定位、识别等三方能力，并管理供后端服务调用的 API Key。",
    "tp.tab.catalog": "服务配置",
    "tp.tab.keys": "API Key",
    "tp.allCategories": "全部分类",
    "tp.allProviders": "全部供应商",
    "tp.viewAllCategories": "查看全部分类",
    "tp.viewApis": "查看 API",
    "tp.viewDocs": "查看文档",
    "tp.backCatalog": "返回服务配置",
    "tp.enabled": "已开启",
    "tp.disabled": "未开启",
    "tp.ineligible": "套餐不足",
    "tp.keys.hint": "使用 API Key 从后端服务调用三方服务。",
    "tp.keys.create": "创建 Key",
    "tp.keys.empty": "尚未创建 API Key",
    "tp.keys.revokeTitle": "撤销 API Key",
    "tp.keys.revokeBody": "撤销后，该 Key 将无法用于新的调用。",
    "tp.keys.revokeConfirm": "撤销 API Key",
    // 5. Secrets
    "sec.title": "密钥库",
    "sec.subtitle": "当前空间的独立密钥库，启用后占用 1 个实例名额，支持后端服务按需引用。",
    "sec.uninitTitle": "启用密钥库",
    "sec.uninitBody": "当前空间的独立密钥库，启用后占用 1 个实例名额，支持后端服务按需引用。首次启用需前往 Tiana Console 一次性保存安全口令（用于查看密钥明文），完成后返回刷新即可直接管理密钥。",
    "sec.goConsoleInit": "前往 Console 启用并保存安全口令",
    "sec.refreshStatus": "已启用，刷新状态",
    "sec.goConsolePlain": "前往 Console 查看明文 / 找回口令",
    "sec.tab.overview": "概览",
    "sec.tab.secrets": "密钥管理",
    "sec.tab.monitoring": "监控",
    "sec.countLabel": "密钥总数",
    "sec.observedAt": "统计更新时间",
    "sec.wakeTitle": "密钥列表",
    "sec.wakeHint": "为避免误触唤醒休眠实例，点击下方按钮或输入关键词搜索后再加载列表。",
    "sec.wakeBtn": "加载密钥列表",
    "sec.add": "添加密钥",
    "sec.update": "更新",
    "sec.keyCol": "密钥名称",
    "sec.versionCol": "当前版本",
    "sec.consoleNote": "出于安全策略，密钥明文查看与安全口令找回仅在 Tiana Console 开放；插件内支持列表、新增、更新与删除。",
    "sec.keyPlaceholder": "例如 production/database/password",
    "sec.keyHint": "仅支持小写字母、数字、下划线、短横线和斜杠。",
    "sec.valueLabel": "密钥值",
    "sec.valueHint": "允许空字符串，保存时不去除空格或换行。",
    "sec.deleteTitle": "删除密钥",
    "sec.deleteBody": "删除后，引用此密钥的后端服务在下次读取时可能失败。",
    "sec.deleteConfirm": "删除密钥",
    // 6. Repositories
    "repo.title": "代码仓库",
    "repo.subtitle": "管理当前空间的托管 Git 代码仓库。",
    "repo.create": "创建仓库",
    "repo.emptyTitle": "还没有代码仓库",
    "repo.emptyHint": "创建代码仓库后，可在这里浏览文件、提交历史与管理访问凭据。",
    "repo.notFound": "代码仓库不存在或已被删除",
    "repo.deleteBtn": "删除仓库",
    "repo.deleteTitle": "删除代码仓库",
    "repo.deleteBody": "删除后仓库及全部提交历史将被永久清除，无法恢复。",
    "repo.tab.overview": "概览",
    "repo.tab.browse": "仓库浏览",
    "repo.tab.metrics": "监控",
    "repo.tab.connection": "连接管理",
    "repo.linkedWeb": "关联 Web 应用",
    "repo.browse.wakeTitle": "浏览代码仓库",
    "repo.browse.wakeHint": "点击加载分支与文件目录（将唤醒休眠中的仓库实例）。",
    "repo.browse.wakeBtn": "加载仓库内容",
    "repo.browse.files": "文件",
    "repo.browse.commits": "提交历史",
    "repo.browse.emptyRepo": "当前仓库为空，可使用下方克隆地址推送首个提交。",
    "repo.conn.address": "仓库地址",
    "repo.conn.cloneHint": "克隆与推送依赖 Tiana CLI 自带的远程助手，请先安装并登录 Tiana CLI。"
  };
  var consoleEn = {
    "nav.group.dev": "Develop",
    "nav.group.cloud": "Cloud resources",
    "nav.functions": "Functions",
    "nav.thirdParty": "Third-party",
    "nav.databases": "Databases",
    "nav.files": "File storage",
    "nav.secrets": "Secrets",
    "nav.repositories": "Repositories",
    "nav.collapse": "Collapse navigation",
    "nav.expand": "Expand navigation",
    "nav.switchModule": "Switch section",
    "nav.capabilitiesError": "Some cloud sections failed to load",
    "nav.capabilitiesRetry": "Retry",
    "nav.accountMenu": "Account menu",
    "auth.signedOut": "Not signed in",
    "console.close": "Close",
    "console.processing": "Processing…",
    "console.basicInfo": "Basic info",
    "console.usageTitle": "Usage",
    "console.actionsCol": "Actions",
    "console.searchBtn": "Search",
    "console.ttl1h": "1 hour",
    "console.ttl7d": "7 days",
    "console.ttl30d": "30 days",
    "console.collapse": "Collapse",
    "console.expandTables": "Show tables",
    "console.backToDir": "← Back to folder",
    "console.justNow": "Just now",
    "console.minutesAgo": "m ago",
    "console.hoursAgo": "h ago",
    "console.daysAgo": "d ago",
    "console.requestFailed": "Request failed. Please try again.",
    "console.noMatch": "No matching results.",
    "console.selectAllPage": "Select all on page",
    "console.sortedByName": "Sorted by name",
    "console.sizeCol": "Size",
    "console.modifiedCol": "Modified",
    "console.firstPage": "First page",
    "console.nextPage": "Next page",
    "console.folderName": "Folder name",
    "console.savePath": "Save path",
    "console.apiCol": "API",
    "console.providerCol": "Provider",
    "console.quotaCol": "Cycle quota",
    "console.priceCol": "Pricing",
    "console.docsCol": "Docs",
    "console.engineLabel": "Engine",
    "console.currentBranch": "Current branch",
    "console.branchName": "Branch name",
    "console.autoDelete": "Auto-delete",
    "console.noAutoDelete": "Never",
    "console.newBranchName": "New branch name",
    "console.connectDb": "Connect to database",
    "console.cliConnect": "CLI command",
    "console.instanceTokens": "Instance credentials",
    "console.branchTokens": "Branch credentials",
    "console.repoTokens": "Repository credentials",
    "console.createdState": "Created",
    "console.noSecretMatch": "No matching secrets.",
    "console.noSecretsYet": "No secrets in store yet.",
    "console.searchSecretPlaceholder": "Search secret names",
    "console.secretValuePlaceholder": "Enter secret value",
    "console.enableFn": "Enable function",
    "console.disableFn": "Disable function",
    "console.enableDb": "Enable database",
    "console.disableDb": "Disable database",
    "console.enableRepo": "Enable repository",
    "console.disableRepo": "Disable repository",
    "console.sourceEdit": "Source editor",
    "console.sourcePlaceholder": "Select a file above to edit source…",
    "console.buildVersion": "Version",
    "console.buildArtifactSize": "Artifact size",
    "console.buildSubmittedAt": "Submitted",
    "console.fnAddress": "Service URL",
    "console.readyAfterAssign": "Assigned when ready",
    "console.emptyResp": "(Empty response)",
    "console.commitVer": "Commit",
    "console.commitMsg": "Message",
    "console.commitAuthor": "Author",
    "console.commitTime": "Time",
    "console.wakingRepo": "Waking and reading repository…",
    "console.back": "Back",
    "console.refresh": "Refresh",
    "console.retry": "Retry",
    "console.save": "Save",
    "console.saving": "Saving…",
    "console.cancel": "Cancel",
    "console.confirm": "Confirm",
    "console.delete": "Delete",
    "console.deleting": "Deleting…",
    "console.edit": "Edit info",
    "console.create": "Create",
    "console.creating": "Creating…",
    "console.search": "Search names or IDs",
    "console.clearFilter": "Clear filters",
    "console.allGroups": "All groups",
    "console.ungrouped": "Ungrouped",
    "console.allStates": "All statuses",
    "console.copy": "Copy",
    "console.copied": "Copied",
    "console.show": "Show",
    "console.hide": "Hide",
    "console.loading": "Loading…",
    "console.openConsole": "Open Console",
    "console.viewUsageConsole": "View full usage in Console",
    "console.groupLabel": "Group",
    "console.notesLabel": "Notes",
    "console.nameLabel": "Name",
    "console.statusLabel": "Status",
    "console.storageLabel": "Storage",
    "console.computeLabel": "Cycle compute",
    "console.updatedAtLabel": "Updated",
    "console.createdAtLabel": "Created",
    "console.lastErrorLabel": "Last error",
    "console.noNotes": "No notes",
    "console.none": "None",
    "console.enable": "Enable",
    "console.disable": "Disable",
    "console.tableView": "Table view",
    "console.cardView": "Card view",
    "state.active": "Running",
    "state.ready": "Running",
    "state.sleeping": "Sleeping",
    "state.pending": "Creating",
    "state.failed": "Error",
    "state.unknown": "Pending check",
    "state.disabled": "Disabled",
    "state.adminBlocked": "Admin blocked",
    "state.deleting": "Deleting",
    "dirty.title": "Discard unsaved changes?",
    "dirty.body": "You have unsaved changes on this page. Leaving or switching spaces will discard them.",
    "dirty.confirm": "Discard and continue",
    "dirty.cancel": "Keep editing",
    "danger.typeNameHint": "Type the exact name to confirm deletion",
    "danger.nameMismatch": "Entered name does not match",
    "tokens.title": "Access credentials",
    "tokens.create": "Create credential",
    "tokens.empty": "No access credentials yet",
    "tokens.name": "Name",
    "tokens.expires": "Expires",
    "tokens.status": "Status",
    "tokens.active": "Active",
    "tokens.revoked": "Revoked",
    "tokens.neverExpires": "Never expires",
    "tokens.revoke": "Revoke",
    "tokens.revokeTitle": "Revoke access credential",
    "tokens.revokeBody": "Connections using this credential will stop working immediately.",
    "tokens.revokeConfirm": "Revoke credential",
    "tokens.createdTitle": "Credential created",
    "tokens.createdHint": "Copy and store it now. It cannot be viewed again after closing.",
    "metrics.title": "Monitoring",
    "metrics.range.1h": "Last 1h",
    "metrics.range.6h": "Last 6h",
    "metrics.range.24h": "Last 24h",
    "metrics.range.7d": "Last 7d",
    "metrics.empty": "No metrics yet for this range (sampling may be delayed)",
    "metrics.zero": "Measured value is 0 for this range",
    "metrics.error": "Could not load metrics. Please retry.",
    "fn.title": "Functions",
    "fn.subtitle": "Manage Go backend functions in this space, including source, builds, and testing.",
    "fn.create": "Create function",
    "fn.emptyTitle": "No functions yet",
    "fn.emptyHint": "Create a backend function to edit source, deploy builds, and view logs.",
    "fn.notFound": "Function not found or deleted",
    "fn.deleteBtn": "Delete function",
    "fn.deleteTitle": "Delete function",
    "fn.deleteBody": "Deleting stops the service and removes build artifacts permanently.",
    "fn.deleteWithGit": "Also delete the source repository created for this function",
    "fn.sleep": "Force sleep",
    "fn.sleepDone": "Force sleep requested. The next request will wake it automatically.",
    "fn.tab.overview": "Overview",
    "fn.tab.source": "Source",
    "fn.tab.builds": "Builds",
    "fn.tab.config": "Config",
    "fn.tab.connection": "Connect",
    "fn.tab.logsMetrics": "Logs & Metrics",
    "fn.tab.invoke": "Invoke",
    "fn.publicTraffic": "Public traffic",
    "fn.source.save": "Save changes",
    "fn.source.publish": "Build & publish",
    "fn.source.upToDate": "Source matches the published release",
    "fn.source.dirtyHint": "Save changes before building",
    "fn.builds.published": "Published release",
    "fn.builds.running": "Running release",
    "fn.builds.notPublished": "Not published",
    "fn.builds.sleeping": "Stopped (sleeping)",
    "fn.builds.nextWake": "Updates on next wake",
    "fn.builds.viewLog": "View log",
    "fn.builds.deleteArtifact": "Delete artifact",
    "fn.builds.empty": "No builds yet",
    "fn.config.params": "Parameters",
    "fn.config.addParam": "Add parameter",
    "fn.config.downloadParams": "Download config",
    "fn.config.plain": "Plain",
    "fn.config.secret": "Secret",
    "fn.config.saveParams": "Save parameters",
    "fn.config.retryApply": "Retry apply",
    "fn.config.cors": "CORS",
    "fn.config.advanced": "Advanced",
    "fn.config.portHealth": "Port health check",
    "fn.config.maxReq": "Max concurrent requests",
    "fn.config.maxConn": "Max connections",
    "fn.logs.segmentLogs": "Runtime logs",
    "fn.logs.segmentMetrics": "Metrics",
    "fn.logs.recent30m": "Last 30 minutes",
    "fn.logs.custom": "Custom range",
    "fn.logs.allStreams": "All streams",
    "fn.logs.hint": "Logs are kept for 7 days in reverse chronological order without waking the service.",
    "fn.logs.empty": "No logs in this time range",
    "fn.invoke.send": "Send request",
    "fn.invoke.sending": "Sending…",
    "fn.invoke.authAccount": "Temporary account credential",
    "fn.invoke.authCustom": "Custom token",
    "fn.invoke.customToken": "Access token",
    "fn.invoke.response": "Response",
    "fn.invoke.truncated": "Response body truncated for display",
    "db.title": "Databases",
    "db.subtitle": "Manage SQLite databases, branches, and interactive SQL queries.",
    "db.create": "Create database",
    "db.emptyTitle": "No databases yet",
    "db.emptyHint": "Create a database to manage branches, credentials, and run SQL queries.",
    "db.notFound": "Database not found or deleted",
    "db.deleteBtn": "Delete database",
    "db.deleteTitle": "Delete database",
    "db.deleteBody": "Deleting permanently removes the database and all its branches.",
    "db.tab.overview": "Overview",
    "db.tab.branches": "Branches",
    "db.tab.query": "SQL Query",
    "db.tab.metrics": "Metrics",
    "db.tab.connection": "Connect",
    "db.branch.root": "Root",
    "db.branch.protected": "Protected",
    "db.branch.createChild": "Create branch",
    "db.branch.rename": "Rename",
    "db.branch.reset": "Reset",
    "db.branch.delete": "Delete branch",
    "db.branch.select": "Switch branch",
    "db.sql.run": "Run SQL",
    "db.sql.cancel": "Cancel",
    "db.sql.tables": "Tables",
    "db.sql.noTables": "No tables yet. Run a CREATE TABLE statement on the right.",
    "db.sql.placeholder": "Enter SQL statement, press Ctrl/Cmd + Enter to run…",
    "db.sql.writeTitle": "Confirm write SQL?",
    "db.sql.writeBody": "This statement may modify or delete data. Please review before running.",
    "db.sql.writeConfirm": "Run SQL",
    "db.sql.cancelledRead": "Query cancelled.",
    "db.sql.unknownWrite": "Execution result is unconfirmed. Query to verify state before retrying.",
    "db.sql.emptyResult": "Query succeeded with 0 rows.",
    "db.conn.accessAddress": "Access address",
    "db.conn.branchAddress": "Branch address",
    "files.title": "File storage",
    "files.subtitle": "Manage files and folders in this space with drag-and-drop upload and preview.",
    "files.used": "File storage used",
    "files.remaining": "Space remaining",
    "files.sharedQuota": "Shared with databases",
    "files.reserved": "Uploading reserved",
    "files.root": "All files",
    "files.newFolder": "New folder",
    "files.upload": "Upload files",
    "files.deleteSelected": "Delete selected",
    "files.emptyTitle": "This folder is empty",
    "files.emptyHint": "Click Upload files or drag files here.",
    "files.dropHint": "Drop files to upload to this folder",
    "files.footerNote": "Drag files here to upload · File storage does not use instance quota.",
    "files.uploadTitle": "Upload files",
    "files.startUpload": "Start upload",
    "files.addMore": "Add files",
    "files.conflictTitle": "A file with this name already exists",
    "files.conflictBody": "Replacing deletes the existing file first. If upload fails, the original cannot be recovered.",
    "files.confirmReplace": "Confirm replace",
    "files.checkResult": "Check upload result",
    "files.tooLarge": "File exceeds the single-file upload size limit.",
    "files.previewUnsupported": "Preview is not available for this file type. Download to view locally.",
    "files.download": "Download",
    "files.deleteTitle": "Delete selected items?",
    "files.deleteConfirm": "Delete selected",
    "tp.title": "Third-party services",
    "tp.subtitle": "Enable speech, location, and OCR services for this space and manage API keys.",
    "tp.tab.catalog": "Services",
    "tp.tab.keys": "API Keys",
    "tp.allCategories": "All categories",
    "tp.allProviders": "All providers",
    "tp.viewAllCategories": "View all categories",
    "tp.viewApis": "View APIs",
    "tp.viewDocs": "View docs",
    "tp.backCatalog": "Back to services",
    "tp.enabled": "Enabled",
    "tp.disabled": "Disabled",
    "tp.ineligible": "Plan required",
    "tp.keys.hint": "Use API keys to call third-party services from functions.",
    "tp.keys.create": "Create key",
    "tp.keys.empty": "No API keys yet",
    "tp.keys.revokeTitle": "Revoke API Key",
    "tp.keys.revokeBody": "Revoked keys can no longer be used for new requests.",
    "tp.keys.revokeConfirm": "Revoke API Key",
    "sec.title": "Secrets",
    "sec.subtitle": "Dedicated secret store for this space (uses 1 instance slot) for function references.",
    "sec.uninitTitle": "Enable Secrets",
    "sec.uninitBody": "Dedicated secret store for this space (uses 1 instance slot). First-time setup requires saving a one-time passphrase in Tiana Console to view secret values; return and refresh once enabled.",
    "sec.goConsoleInit": "Enable & save passphrase in Console",
    "sec.refreshStatus": "Enabled, refresh status",
    "sec.goConsolePlain": "View plaintext / recover passphrase in Console",
    "sec.tab.overview": "Overview",
    "sec.tab.secrets": "Secrets",
    "sec.tab.monitoring": "Monitoring",
    "sec.countLabel": "Total secrets",
    "sec.observedAt": "Last updated",
    "sec.wakeTitle": "Secret list",
    "sec.wakeHint": "Click below or search by keyword to load secrets without waking sleeping instances unnecessarily.",
    "sec.wakeBtn": "Load secrets",
    "sec.add": "Add secret",
    "sec.update": "Update",
    "sec.keyCol": "Secret name",
    "sec.versionCol": "Version",
    "sec.consoleNote": "For security, viewing plaintext values and recovering passphrases are only available in Tiana Console.",
    "sec.keyPlaceholder": "e.g. production/database/password",
    "sec.keyHint": "Lowercase letters, digits, underscores, hyphens, and slashes only.",
    "sec.valueLabel": "Secret value",
    "sec.valueHint": "Empty string is allowed; whitespace and newlines are preserved.",
    "sec.deleteTitle": "Delete secret",
    "sec.deleteBody": "Functions referencing this secret may fail on their next read.",
    "sec.deleteConfirm": "Delete secret",
    "repo.title": "Repositories",
    "repo.subtitle": "Manage hosted Git repositories in this space.",
    "repo.create": "Create repository",
    "repo.emptyTitle": "No repositories yet",
    "repo.emptyHint": "Create a repository to browse files, commits, and manage credentials.",
    "repo.notFound": "Repository not found or deleted",
    "repo.deleteBtn": "Delete repository",
    "repo.deleteTitle": "Delete repository",
    "repo.deleteBody": "Deleting permanently removes the repository and all commit history.",
    "repo.tab.overview": "Overview",
    "repo.tab.browse": "Browse",
    "repo.tab.metrics": "Metrics",
    "repo.tab.connection": "Connect",
    "repo.linkedWeb": "Linked Web App",
    "repo.browse.wakeTitle": "Browse repository",
    "repo.browse.wakeHint": "Load branches and files (wakes a sleeping repository instance).",
    "repo.browse.wakeBtn": "Load repository",
    "repo.browse.files": "Files",
    "repo.browse.commits": "Commits",
    "repo.browse.emptyRepo": "This repository is empty. Push your first commit using the clone URL.",
    "repo.conn.address": "Repository URL",
    "repo.conn.cloneHint": "Cloning and pushing use the Tiana CLI remote helper."
  };

  // src/client/shared/console-styles.js
  var CONSOLE_CSS = `
  .tiana-root {
    width: 100%;
    container-type: inline-size;
    container-name: tiana-panel;
    --tiana-surface-subtle: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, var(--dsw-alias-bg-layer-1));
    --tiana-surface-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-layer-1));
    --tiana-surface-active: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, var(--dsw-alias-bg-layer-1));
    --tiana-border-control: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
    --tiana-accent: var(--dsw-alias-brand-primary, #2563eb);
    --tiana-warn-text: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d97706) 45%, var(--dsw-alias-label-primary));
    --tiana-error-text: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 75%, var(--dsw-alias-label-primary));
    --tiana-danger-bg: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 72%, #000000);
  }
  .tiana-root svg {
    flex-shrink: 0;
    overflow: visible;
  }
  .tiana-tabular {
    font-variant-numeric: tabular-nums;
  }

  /* Left Navigation: collapsible 196px <-> 52px rail + scroll fade */
  .tiana-nav-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 0 4px 6px;
  }
  .tiana-nav-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--dsw-alias-label-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tiana-nav-collapse-btn {
    width: 28px;
    height: 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    cursor: pointer;
    flex: none;
  }
  .tiana-nav-items {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-bottom: 10px;
    scrollbar-width: thin;
  }
  .tiana-nav-items.has-more-below {
    mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent 100%);
  }
  .tiana-nav-item.is-active {
    background: var(--tiana-surface-active);
    color: var(--dsw-alias-label-primary);
    font-weight: 600;
  }
  .tiana-nav-group-label {
    padding: 10px 10px 4px;
    font-size: 11px;
    line-height: 16px;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--dsw-alias-label-secondary);
    text-transform: uppercase;
  }
  .tiana-nav-group-label:first-child {
    padding-top: 2px;
  }
  .tiana-nav-cap-retry {
    margin: 6px 6px 0;
    padding: 7px 9px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--tiana-surface-subtle);
    font-size: 11px;
    line-height: 16px;
    color: var(--dsw-alias-label-secondary);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tiana-nav-cap-retry button {
    align-self: flex-start;
    border: 0;
    background: transparent;
    padding: 0;
    color: var(--tiana-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  /* Short-viewport nav compactness (prevents clipped icons on short viewports) */
  @media (max-height: 620px) {
    .tiana-nav {
      padding: 10px 10px;
      gap: 4px;
    }
    .tiana-nav-group-label {
      padding: 6px 10px 2px;
    }
    .tiana-nav-item {
      padding: 6px 10px;
      line-height: 17px;
    }
  }

  /* 52px collapsed rail */
  .tiana-nav.is-collapsed {
    width: 52px;
    flex: 0 0 52px;
    padding: 12px 6px;
    align-items: center;
  }
  .tiana-nav.is-collapsed .tiana-nav-top {
    justify-content: center;
    padding: 0 0 6px;
    width: 100%;
  }
  .tiana-nav.is-collapsed .tiana-nav-title,
  .tiana-nav.is-collapsed .tiana-nav-group-label,
  .tiana-nav.is-collapsed .tiana-nav-footer,
  .tiana-nav.is-collapsed .tiana-nav-cap-retry {
    display: none;
  }
  .tiana-nav.is-collapsed .tiana-nav-items {
    width: 100%;
    align-items: center;
  }
  .tiana-nav.is-collapsed .tiana-nav-item {
    width: 38px;
    height: 34px;
    padding: 0;
    justify-content: center;
  }
  .tiana-nav.is-collapsed .tiana-nav-item > span {
    display: none;
  }
  .tiana-nav.is-collapsed .tiana-nav-bottom {
    width: 100%;
    align-items: center;
  }
  .tiana-nav.is-collapsed .tiana-account {
    width: 100%;
    padding: 8px 0 0;
    align-items: center;
  }
  .tiana-rail-compact-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    position: relative;
    width: 100%;
  }
  .tiana-rail-icon-btn {
    width: 36px;
    height: 34px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
    cursor: pointer;
    position: relative;
  }
  .tiana-rail-popover {
    position: absolute;
    left: 44px;
    bottom: 0;
    z-index: 40;
    width: 224px;
    max-height: min(300px, 45vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 8px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
  }
  .tiana-rail-popover.has-more-below {
    mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent 100%);
  }

  /* Space menu bounded height everywhere */
  .tiana-space-menu {
    max-height: min(300px, 45vh);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .tiana-narrow-bar .tiana-space-menu {
    top: calc(100% + 6px);
    bottom: auto;
    right: 0;
    left: auto;
    min-width: 176px;
  }

  /* Narrow container topbar (driven by .tiana-root.is-narrow) */
  .tiana-narrow-bar {
    display: none;
    flex: 0 0 auto;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-1);
    position: relative;
    z-index: 25;
  }
  .tiana-root.is-narrow {
    flex-direction: column;
  }
  .tiana-root.is-narrow .tiana-nav {
    display: none !important;
  }
  .tiana-root.is-narrow .tiana-narrow-bar {
    display: flex;
  }
  .tiana-root.is-narrow .tiana-content-scroll {
    padding: 16px 14px 32px;
  }
  .tiana-root.is-narrow .tiana-c-kv-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }

  .tiana-module-switcher {
    position: relative;
    min-width: 0;
    flex: 1 1 auto;
  }
  .tiana-module-trigger {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    max-width: 100%;
    height: 32px;
    padding: 0 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }
  .tiana-module-trigger-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .tiana-module-menu {
    position: absolute;
    left: 0;
    top: calc(100% + 6px);
    z-index: 45;
    width: min(260px, calc(100vw - 24px));
    max-height: min(440px, 70vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
  }
  .tiana-narrow-right {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
    position: relative;
  }
  .tiana-account-menu-popover {
    position: absolute;
    right: 0;
    top: calc(100% + 6px);
    z-index: 45;
    width: 224px;
    max-height: min(300px, 45vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  /* Content area container query */
  .tiana-content {
    container-type: inline-size;
    container-name: tiana-main;
  }
  .tiana-console-wrap {
    max-width: 1120px;
    margin: 0 auto;
    min-width: 0;
  }

  /* Two-layer page header */
  .tiana-c-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
  }
  .tiana-c-header-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .tiana-c-title-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    min-width: 0;
  }
  .tiana-c-title {
    margin: 0;
    font-size: 24px;
    line-height: 32px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-space-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 9px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 999px;
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-secondary);
    font-size: 11px;
    line-height: 18px;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tiana-c-subtitle {
    margin: 4px 0 0;
    font-size: 13px;
    line-height: 20px;
    color: var(--dsw-alias-label-secondary);
  }
  .tiana-c-toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
  .tiana-c-select {
    height: 34px;
    padding: 0 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    max-width: 100%;
  }
  .tiana-c-select:focus-visible {
    outline: 2px solid var(--tiana-accent);
    outline-offset: 2px;
  }

  /* Panels, Cards, Tables */
  .tiana-c-panel {
    border: 1px solid var(--tiana-border-control);
    border-radius: 11px;
    background: var(--dsw-alias-bg-layer-1);
    padding: 16px 18px;
    min-width: 0;
  }
  .tiana-c-panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }
  .tiana-c-panel-title {
    margin: 0;
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-kv {
    display: flex;
    flex-direction: column;
  }
  .tiana-c-kv-row {
    display: grid;
    grid-template-columns: 128px minmax(0, 1fr);
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--dsw-alias-border-l1);
    font-size: 13px;
    line-height: 20px;
    align-items: start;
  }
  .tiana-c-kv-row:first-child {
    border-top: 0;
    padding-top: 2px;
  }
  .tiana-c-kv-label {
    color: var(--dsw-alias-label-secondary);
    font-size: 12px;
  }
  .tiana-c-kv-val {
    color: var(--dsw-alias-label-primary);
    min-width: 0;
    overflow-wrap: anywhere;
  }

  /* Horizontal scroll table with left/right fade cues */
  .tiana-c-table-outer {
    position: relative;
    border: 1px solid var(--tiana-border-control);
    border-radius: 10px;
    background: var(--dsw-alias-bg-layer-1);
    overflow: hidden;
  }
  .tiana-c-table-wrap {
    position: relative;
    overflow-x: auto;
    overscroll-behavior-x: contain;
  }
  .tiana-c-table-outer.can-scroll-right::after,
  .tiana-c-table-outer.can-scroll-left::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 24px;
    pointer-events: none;
    z-index: 2;
  }
  .tiana-c-table-outer.can-scroll-right::after {
    right: 0;
    background: linear-gradient(to left, var(--dsw-alias-bg-layer-1), transparent);
  }
  .tiana-c-table-outer.can-scroll-left::before {
    left: 0;
    background: linear-gradient(to right, var(--dsw-alias-bg-layer-1), transparent);
  }
  .tiana-c-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    text-align: left;
  }
  .tiana-c-table th {
    padding: 10px 14px;
    font-size: 12px;
    font-weight: 500;
    color: var(--dsw-alias-label-secondary);
    border-bottom: 1px solid var(--dsw-alias-border-l1);
    white-space: nowrap;
  }
  .tiana-c-table td {
    padding: 12px 14px;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
    vertical-align: middle;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-table tbody tr:last-child td {
    border-bottom: 0;
  }
  .tiana-c-link-btn {
    border: 0;
    background: transparent;
    padding: 0;
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-weight: 600;
    text-align: left;
    cursor: pointer;
    text-underline-offset: 3px;
  }
  /* Long unbreakable names stay truncated and never crush sibling columns */
  .tiana-c-name-ellipsis {
    max-width: 260px;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tiana-c-nowrap {
    white-space: nowrap;
  }
  .tiana-c-subline {
    font-size: 11px;
    line-height: 16px;
    color: var(--dsw-alias-label-secondary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 260px;
  }
  .tiana-c-mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
  }

  /* WCAG >= 4.5:1 status badge (primary text + colored semantic dot) */
  .tiana-c-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 9px;
    border-radius: 999px;
    font-size: 11px;
    line-height: 16px;
    font-weight: 500;
    white-space: nowrap;
    border: 1px solid var(--tiana-border-control);
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex: none;
    background: var(--dsw-alias-label-secondary);
  }
  .tiana-c-badge.is-ok .tiana-c-badge-dot {
    background: var(--dsw-alias-state-success-primary, #16a34a);
  }
  .tiana-c-badge.is-warn .tiana-c-badge-dot {
    background: var(--dsw-alias-state-warn-primary, #d97706);
  }
  .tiana-c-badge.is-bad .tiana-c-badge-dot {
    background: var(--dsw-alias-state-error-primary, #dc2626);
  }

  /* Detail tabs with visible left/right scroll fade cues */
  .tiana-c-tabs-wrap {
    position: relative;
    margin: 16px 0;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  .tiana-c-tabs-wrap.can-scroll-right::after,
  .tiana-c-tabs-wrap.can-scroll-left::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 1px;
    width: 26px;
    pointer-events: none;
    z-index: 2;
  }
  .tiana-c-tabs-wrap.can-scroll-right::after {
    right: 0;
    background: linear-gradient(to left, var(--dsw-alias-bg-base), transparent);
  }
  .tiana-c-tabs-wrap.can-scroll-left::before {
    left: 0;
    background: linear-gradient(to right, var(--dsw-alias-bg-base), transparent);
  }
  .tiana-c-tabs {
    display: flex;
    align-items: center;
    gap: 4px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: thin;
    padding-bottom: 1px;
  }
  .tiana-c-tab {
    flex: none;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    padding: 8px 12px;
    cursor: pointer;
    white-space: nowrap;
  }
  .tiana-c-tab:focus-visible {
    outline: 2px solid var(--tiana-accent);
    outline-offset: -2px;
    border-radius: 6px 6px 0 0;
  }
  .tiana-c-tab.is-active {
    color: var(--dsw-alias-label-primary);
    border-bottom-color: var(--tiana-accent);
    font-weight: 600;
  }

  /* Segmented control (adaptive track + align-self: flex-start) */
  .tiana-c-segmented {
    display: inline-flex;
    align-self: flex-start;
    padding: 3px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 9px;
    background: var(--tiana-surface-subtle);
    gap: 2px;
  }
  .tiana-c-segmented button {
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    font: inherit;
    font-size: 12px;
    font-weight: 500;
    padding: 5px 12px;
    cursor: pointer;
  }
  .tiana-c-segmented button.is-active {
    background: var(--dsw-alias-bg-layer-1);
    color: var(--dsw-alias-label-primary);
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
  }

  /* Custom accessible Switch */
  .tiana-switch {
    position: relative;
    width: 36px;
    height: 20px;
    padding: 2px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 999px;
    background: var(--tiana-surface-active);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: background-color 0.15s ease;
    flex: none;
  }
  .tiana-switch[aria-checked="true"] {
    background: var(--tiana-accent);
    border-color: var(--tiana-accent);
  }
  .tiana-switch:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .tiana-switch:focus-visible {
    outline: 2px solid var(--tiana-accent);
    outline-offset: 2px;
  }
  .tiana-switch-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
    transform: translateX(0);
    transition: transform 0.15s ease;
  }
  .tiana-switch[aria-checked="true"] .tiana-switch-thumb {
    transform: translateX(16px);
    background: var(--dsw-alias-bg-base, #ffffff);
  }

  /* Cards grid */
  .tiana-c-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 12px;
  }
  .tiana-c-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .tiana-c-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
  .tiana-c-card {
    border: 1px solid var(--tiana-border-control);
    border-radius: 11px;
    background: var(--dsw-alias-bg-layer-1);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  /* Function parameter row (responsive 4-col -> 2-row) */
  .tiana-fn-param-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 92px minmax(0, 1.5fr) 32px;
    gap: 8px;
    align-items: center;
  }

  /* Provider brand icon neutral rounded light backing */
  .tiana-provider-icon-wrap {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: #f5f6f8;
    border: 1px solid var(--tiana-border-control);
    padding: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .tiana-provider-icon-wrap img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  /* Progress bar track (visible in light mode) */
  .tiana-progress-track {
    height: 6px;
    border-radius: 999px;
    background: var(--tiana-surface-active);
    margin-top: 10px;
    overflow: hidden;
  }
  .tiana-progress-fill {
    height: 100%;
    border-radius: inherit;
    background: var(--tiana-accent);
  }

  /* SQL Workbench container-query adaptive layout */
  .tiana-sql-layout {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }
  .tiana-sql-layout.is-tables-collapsed {
    grid-template-columns: minmax(0, 1fr);
  }
  .tiana-sql-sidebar {
    overflow: hidden;
    min-width: 0;
  }
  .tiana-sql-mobile-tables {
    display: none;
  }
  .tiana-sql-editor {
    width: 100%;
    min-height: 120px;
    max-height: min(260px, 34vh);
    resize: vertical;
    padding: 10px 12px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font: 12px/19px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  .tiana-scroll-box {
    max-height: min(360px, 46vh);
    overflow: auto;
    overscroll-behavior: contain;
  }

  /* Drag overlay (pointer-events: none, only shown when dragging) */
  .tiana-files-drop-shell {
    position: relative;
  }
  .tiana-files-drop-overlay {
    position: absolute;
    inset: 0;
    z-index: 15;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px dashed var(--tiana-accent);
    border-radius: 11px;
    background: color-mix(in srgb, var(--tiana-accent) 12%, var(--dsw-alias-bg-layer-1));
    color: var(--dsw-alias-label-primary);
    font-size: 14px;
    font-weight: 600;
  }

  /* Inline upload conflict alert inside upload modal (no nested modal!) */
  .tiana-inline-conflict {
    margin-top: 8px;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid var(--dsw-alias-state-warn-primary, #d97706);
    background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d97706) 10%, var(--dsw-alias-bg-layer-1));
    color: var(--tiana-warn-text);
    font-size: 12px;
    line-height: 18px;
  }

  /* Form controls & modal dialog */
  .tiana-c-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }
  .tiana-c-field label {
    font-size: 12px;
    font-weight: 500;
    color: var(--dsw-alias-label-primary);
  }
  .tiana-c-input, .tiana-c-textarea {
    width: 100%;
    padding: 7px 10px;
    border: 1px solid var(--tiana-border-control);
    border-radius: 8px;
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font: inherit;
    font-size: 13px;
  }
  .tiana-c-input[aria-invalid="true"], .tiana-c-textarea[aria-invalid="true"] {
    border-color: var(--dsw-alias-state-error-primary, #dc2626);
  }
  .tiana-c-field-hint {
    font-size: 11px;
    color: var(--dsw-alias-label-secondary);
  }
  .tiana-c-field-error {
    font-size: 11px;
    color: var(--tiana-error-text);
  }
  /* WCAG >= 5.0:1 danger & warn buttons */
  .tiana-btn-danger {
    background: var(--tiana-danger-bg);
    color: #ffffff;
    border-color: transparent;
  }
  .tiana-btn-warn {
    border-color: var(--tiana-warn-text);
    color: var(--tiana-warn-text);
    background: transparent;
  }
  .tiana-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 80;
    background: rgba(0, 0, 0, 0.52);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .tiana-modal-card {
    width: min(560px, 100%);
    max-height: calc(100vh - 32px);
    display: flex;
    flex-direction: column;
    border: 1px solid var(--tiana-border-control);
    border-radius: 12px;
    background: var(--dsw-alias-bg-layer-1);
    color: var(--dsw-alias-label-primary);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    overflow: hidden;
  }
  .tiana-modal-card.is-lg {
    width: min(740px, 100%);
  }
  .tiana-modal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 14px 18px;
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  .tiana-modal-head h2 {
    margin: 0;
    font-size: 15px;
    line-height: 22px;
    font-weight: 600;
  }
  .tiana-modal-body {
    padding: 16px 18px;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .tiana-modal-foot {
    padding: 12px 18px;
    border-top: 1px solid var(--dsw-alias-border-l1);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;
  }

  /* Alert / Error Banner (deepened contrast) */
  .tiana-c-alert {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding: 10px 14px;
    border-radius: 9px;
    border: 1px solid var(--tiana-border-control);
    background: var(--tiana-surface-subtle);
    color: var(--dsw-alias-label-primary);
    font-size: 12px;
    line-height: 18px;
  }
  .tiana-c-alert.is-error {
    border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 55%, transparent);
    color: var(--tiana-error-text);
  }
  .tiana-c-alert.is-warn {
    border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d97706) 55%, transparent);
    color: var(--tiana-warn-text);
  }

  /* Skeleton (visible in light mode) */
  .tiana-c-skeleton {
    height: 44px;
    border-radius: 8px;
    background: var(--tiana-surface-active);
    animation: tiana-pulse 1.4s ease-in-out infinite;
  }
  @keyframes tiana-pulse {
    0%, 100% { opacity: 0.55; }
    50% { opacity: 1; }
  }

  /* Hover states strictly inside @media (hover: hover) */
  @media (hover: hover) {
    .tiana-nav-collapse-btn:hover,
    .tiana-nav-item:hover {
      background: var(--tiana-surface-hover);
      color: var(--dsw-alias-label-primary);
    }
    .tiana-rail-icon-btn:hover {
      background: var(--tiana-surface-hover);
    }
    .tiana-c-link-btn:hover {
      text-decoration: underline;
    }
    .tiana-c-table tbody tr:hover {
      background: var(--tiana-surface-hover);
    }
    .tiana-c-tab:hover {
      color: var(--dsw-alias-label-primary);
    }
    .tiana-btn-danger:hover:not(:disabled) {
      opacity: 0.9;
    }
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .tiana-c-skeleton, .tiana-spinner, .tiana-switch, .tiana-switch-thumb {
      animation: none !important;
      transition: none !important;
    }
  }

  /* Granular @container tiana-main breakpoints for medium host widths */
  @container tiana-main (min-width: 701px) and (max-width: 820px) {
    .tiana-sql-layout {
      grid-template-columns: 190px minmax(0, 1fr);
    }
  }
  @container tiana-main (max-width: 700px) {
    .tiana-sql-layout {
      grid-template-columns: minmax(0, 1fr);
    }
    .tiana-sql-sidebar {
      display: none;
    }
    .tiana-sql-mobile-tables {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }
  }
  @container tiana-main (max-width: 640px) {
    .tiana-c-grid-3 {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @container tiana-main (max-width: 600px) {
    .tiana-c-grid-2 {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @container tiana-main (max-width: 560px) {
    .tiana-fn-param-row {
      grid-template-columns: minmax(0, 1fr) 92px 32px;
    }
    .tiana-fn-param-row > :nth-child(3) {
      grid-column: 1 / -1;
    }
    .tiana-fn-param-row > :nth-child(4) {
      grid-row: 1;
      grid-column: 3;
    }
  }
`;

  // src/client/shared/console-ui.js
  function createConsoleUI(React) {
    const h = React.createElement;
    const ICON_PATHS = {
      cpu: [
        h("rect", { key: "a", x: 5, y: 5, width: 14, height: 14, rx: 2 }),
        h("rect", { key: "b", x: 9, y: 9, width: 6, height: 6 }),
        h("path", { key: "c", d: "M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" })
      ],
      plugs: [
        h("path", { key: "a", d: "M12 22v-5M9 8V2M15 8V2M18 8v4a6 6 0 0 1-12 0V8z" })
      ],
      database: [
        h("ellipse", { key: "a", cx: 12, cy: 5, rx: 8, ry: 3 }),
        h("path", { key: "b", d: "M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" }),
        h("path", { key: "c", d: "M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" })
      ],
      folder: [
        h("path", { key: "a", d: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })
      ],
      file: [
        h("path", { key: "a", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
        h("path", { key: "b", d: "M14 2v6h6" })
      ],
      lock: [
        h("rect", { key: "a", x: 4, y: 11, width: 16, height: 10, rx: 2 }),
        h("path", { key: "b", d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ],
      gitBranch: [
        h("circle", { key: "a", cx: 6, cy: 6, r: 2.5 }),
        h("circle", { key: "b", cx: 18, cy: 6, r: 2.5 }),
        h("circle", { key: "c", cx: 6, cy: 18, r: 2.5 }),
        h("path", { key: "d", d: "M6 8.5v7M18 8.5a6 6 0 0 1-6 6H6" })
      ],
      arrowLeft: [
        h("path", { key: "a", d: "M19 12H5M12 19l-7-7 7-7" })
      ],
      refresh: [
        h("path", { key: "a", d: "M21 12a9 9 0 1 1-2.64-6.36L21 8" }),
        h("path", { key: "b", d: "M21 3v5h-5" })
      ],
      plus: [
        h("path", { key: "a", d: "M12 5v14M5 12h14" })
      ],
      copy: [
        h("rect", { key: "a", x: 9, y: 9, width: 11, height: 11, rx: 2 }),
        h("path", { key: "b", d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
      ],
      eye: [
        h("path", { key: "a", d: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" }),
        h("circle", { key: "b", cx: 12, cy: 12, r: 2.5 })
      ],
      eyeOff: [
        h("path", { key: "a", d: "M3 3l18 18M10.58 10.58a2 2 0 0 0 2.84 2.84" }),
        h("path", { key: "b", d: "M9.88 5.09A9.77 9.77 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-2.16 3.19" }),
        h("path", { key: "c", d: "M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" })
      ],
      trash: [
        h("path", { key: "a", d: "M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" })
      ],
      download: [
        h("path", { key: "a", d: "M12 3v12M7 10l5 5 5-5M4 20h16" })
      ],
      upload: [
        h("path", { key: "a", d: "M12 15V3M7 8l5-5 5 5M4 20h16" })
      ],
      chevronDown: [
        h("path", { key: "a", d: "M6 9l6 6 6-6" })
      ],
      sidebarToggle: [
        h("rect", { key: "a", x: 3, y: 4, width: 18, height: 16, rx: 2 }),
        h("path", { key: "b", d: "M9 4v16" })
      ],
      user: [
        h("circle", { key: "a", cx: 12, cy: 8, r: 4 }),
        h("path", { key: "b", d: "M4 20a8 8 0 0 1 16 0" })
      ],
      external: [
        h("path", { key: "a", d: "M14 4h6v6M20 4L10 14M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" })
      ],
      close: [
        h("path", { key: "a", d: "M6 6l12 12M18 6L6 18" })
      ],
      check: [
        h("path", { key: "a", d: "M5 13l4 4L19 7" })
      ],
      list: [
        h("path", { key: "a", d: "M4 6h16M4 12h16M4 18h16" })
      ],
      grid: [
        h("rect", { key: "a", x: 3, y: 3, width: 7, height: 7, rx: 1.5 }),
        h("rect", { key: "b", x: 14, y: 3, width: 7, height: 7, rx: 1.5 }),
        h("rect", { key: "c", x: 3, y: 14, width: 7, height: 7, rx: 1.5 }),
        h("rect", { key: "d", x: 14, y: 14, width: 7, height: 7, rx: 1.5 })
      ]
    };
    function ConsoleIcon({ name, size = 16 }) {
      return h(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": true,
          style: { display: "block", flexShrink: 0, overflow: "visible" }
        },
        ...ICON_PATHS[name] ?? ICON_PATHS.file
      );
    }
    async function apiCall(path, options = {}) {
      const { method = "GET", body, signal, rawFormData } = options;
      const init = { method, signal, credentials: "same-origin", headers: { accept: "application/json" } };
      if (rawFormData) {
        init.body = rawFormData;
      } else if (body !== void 0 && method !== "GET" && method !== "HEAD") {
        init.headers["content-type"] = "application/json";
        init.body = JSON.stringify(body);
      }
      const response = await fetch(path, init);
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload || payload.ok === false) {
        const err = payload?.error ?? { code: "REQUEST_FAILED", message: `请求失败（${response.status}）`, status: response.status };
        throw Object.assign(new Error(err.message || "请求未完成，请稍后重试。"), {
          code: err.code || "REQUEST_FAILED",
          status: payload?.status ?? err.status ?? response.status,
          payload
        });
      }
      return payload.data;
    }
    function formatBytes(value) {
      if (value === null || value === void 0 || value === "") return "—";
      let num;
      try {
        const big = BigInt(value);
        if (big === 0n) return "0 B";
        num = Number(big);
      } catch {
        num = Number(value);
        if (!Number.isFinite(num)) return "—";
        if (num === 0) return "0 B";
      }
      const units = ["B", "KB", "MB", "GB", "TB"];
      let idx = 0;
      let val = num;
      while (val >= 1024 && idx < units.length - 1) {
        val /= 1024;
        idx += 1;
      }
      return `${val >= 100 || idx === 0 ? val.toFixed(0) : val.toFixed(2)} ${units[idx]}`;
    }
    function formatCompute(value) {
      if (value === null || value === void 0 || value === "") return "—";
      try {
        const units = BigInt(value);
        const base = 1000000000n;
        const whole = units / base;
        const frac = (units % base).toString().padStart(9, "0").replace(/0+$/, "").slice(0, 4);
        return `${whole.toLocaleString("zh-CN")}${frac ? `.${frac}` : ""}`;
      } catch {
        return String(value);
      }
    }
    function formatFullTime(value) {
      if (!value) return "—";
      const d = typeof value === "number" ? new Date(value > 1e12 ? value : value * 1e3) : new Date(value);
      if (Number.isNaN(d.getTime())) return "—";
      return d.toLocaleString("zh-CN", { hour12: false });
    }
    function formatRelativeTime(value, t) {
      if (!value) return "—";
      const d = typeof value === "number" ? new Date(value > 1e12 ? value : value * 1e3) : new Date(value);
      if (Number.isNaN(d.getTime())) return "—";
      const diffSec = Math.round((Date.now() - d.getTime()) / 1e3);
      if (diffSec < 60) return t ? t("console.justNow") : "刚刚";
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)} ${t ? t("console.minutesAgo") : "分钟前"}`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} ${t ? t("console.hoursAgo") : "小时前"}`;
      if (diffSec < 30 * 86400) return `${Math.floor(diffSec / 86400)} ${t ? t("console.daysAgo") : "天前"}`;
      return d.toLocaleDateString();
    }
    function instanceStateMeta(instance, t) {
      if (!instance) return { tone: "muted", label: t("state.unknown") };
      if (instance.deletion_pending) return { tone: "warn", label: t("state.deleting") };
      if (instance.product_state === "PENDING") return { tone: "warn", label: t("state.pending") };
      if (instance.product_state === "FAILED") return { tone: "bad", label: t("state.failed") };
      if (instance.product_state === "UNKNOWN") return { tone: "warn", label: t("state.unknown") };
      if (instance.enabled === false) {
        return { tone: "muted", label: instance.access?.admin_blocked ? t("state.adminBlocked") : t("state.disabled") };
      }
      if (instance.runtime_status_stale) return { tone: "warn", label: t("state.unknown") };
      if (instance.root_runtime_state === "SLEEPING") return { tone: "muted", label: t("state.sleeping") };
      return { tone: "ok", label: t("state.active") };
    }
    function isWriteSql(sql) {
      const stripped = String(sql ?? "").replace(/--[^\n]*/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ").trim();
      if (!stripped) return false;
      const statements = stripped.split(";").map((s) => s.trim()).filter(Boolean);
      if (statements.length > 1) return true;
      const first = statements[0] || "";
      if (/^(SELECT|EXPLAIN)\b/i.test(first)) return false;
      if (/^PRAGMA\b/i.test(first) && !/=/.test(first)) return false;
      return true;
    }
    function TabBar({ tabs, activeId, onSelect, ariaLabel }) {
      const listRef = React.useRef(null);
      const [fade, setFade] = React.useState({ left: false, right: false });
      const measure = React.useCallback(() => {
        const el = listRef.current;
        if (!el) return;
        const left = el.scrollLeft > 2;
        const right = el.scrollWidth - el.scrollLeft - el.clientWidth > 2;
        setFade((prev) => prev.left === left && prev.right === right ? prev : { left, right });
      }, []);
      React.useEffect(() => {
        const el = listRef.current;
        if (!el) return;
        measure();
        if (typeof ResizeObserver === "function") {
          const ro = new ResizeObserver(measure);
          ro.observe(el);
          return () => ro.disconnect();
        }
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
      }, [measure, tabs.length]);
      const handleKeyDown = (e, idx) => {
        let nextIdx = -1;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;
        else return;
        e.preventDefault();
        const target = tabs[nextIdx];
        if (!target) return;
        onSelect(target.id);
        const buttons = listRef.current?.querySelectorAll('[role="tab"]');
        buttons?.[nextIdx]?.focus?.({ preventScroll: false });
      };
      const wrapCls = `tiana-c-tabs-wrap${fade.left ? " can-scroll-left" : ""}${fade.right ? " can-scroll-right" : ""}`;
      return h(
        "div",
        { className: wrapCls },
        h(
          "div",
          { ref: listRef, className: "tiana-c-tabs", role: "tablist", "aria-label": ariaLabel, onScroll: measure },
          ...tabs.map(
            (item, idx) => h(
              "button",
              {
                key: item.id,
                type: "button",
                role: "tab",
                "aria-selected": activeId === item.id,
                tabIndex: activeId === item.id ? 0 : -1,
                className: `tiana-c-tab${activeId === item.id ? " is-active" : ""}`,
                onClick: () => onSelect(item.id),
                onKeyDown: (e) => handleKeyDown(e, idx)
              },
              item.label
            )
          )
        )
      );
    }
    function ScrollTableWrap({ children, borderless = false, className = "" }) {
      const wrapRef = React.useRef(null);
      const [fade, setFade] = React.useState({ left: false, right: false });
      const measure = React.useCallback(() => {
        const el = wrapRef.current;
        if (!el) return;
        const left = el.scrollLeft > 2;
        const right = el.scrollWidth - el.scrollLeft - el.clientWidth > 2;
        setFade((prev) => prev.left === left && prev.right === right ? prev : { left, right });
      }, []);
      React.useEffect(() => {
        const el = wrapRef.current;
        if (!el) return;
        measure();
        if (typeof ResizeObserver === "function") {
          const ro = new ResizeObserver(measure);
          ro.observe(el);
          return () => ro.disconnect();
        }
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
      }, [measure]);
      const outerCls = `tiana-c-table-outer${fade.left ? " can-scroll-left" : ""}${fade.right ? " can-scroll-right" : ""}`;
      return h(
        "div",
        { className: outerCls, style: borderless ? { border: 0, borderRadius: 0 } : void 0 },
        h("div", { ref: wrapRef, className: `tiana-c-table-wrap${className ? ` ${className}` : ""}`, onScroll: measure }, children)
      );
    }
    function ModalDialog({ open, title, onClose, closeDisabled = false, size = "md", footer, children, closeLabel = "Close" }) {
      const cardRef = React.useRef(null);
      const openerRef = React.useRef(null);
      React.useEffect(() => {
        if (!open) return;
        openerRef.current = document.activeElement;
        const focusTarget = cardRef.current?.querySelector("input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled])") || cardRef.current;
        focusTarget?.focus?.({ preventScroll: true });
        const onKey = (e) => {
          if (e.key === "Escape" && !closeDisabled) {
            e.preventDefault();
            onClose?.();
          }
        };
        window.addEventListener("keydown", onKey);
        return () => {
          window.removeEventListener("keydown", onKey);
          openerRef.current?.focus?.({ preventScroll: true });
        };
      }, [open, closeDisabled, onClose]);
      if (!open) return null;
      return h(
        "div",
        {
          className: "tiana-modal-backdrop",
          role: "presentation",
          onClick: (e) => {
            if (e.target === e.currentTarget && !closeDisabled) onClose?.();
          }
        },
        h(
          "div",
          {
            ref: cardRef,
            className: `tiana-modal-card${size === "lg" ? " is-lg" : ""}`,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": title,
            tabIndex: -1
          },
          h(
            "div",
            { className: "tiana-modal-head" },
            h("h2", null, title),
            h(
              "button",
              {
                type: "button",
                className: "tiana-icon-btn",
                disabled: closeDisabled,
                "aria-label": closeLabel,
                onClick: () => !closeDisabled && onClose?.()
              },
              h(ConsoleIcon, { name: "close", size: 15 })
            )
          ),
          h("div", { className: "tiana-modal-body" }, children),
          footer ? h("div", { className: "tiana-modal-foot" }, footer) : null
        )
      );
    }
    function ConfirmDialog({ open, title, body, confirmLabel, cancelLabel, danger = false, busy = false, error = "", onConfirm, onCancel, children, t }) {
      return h(
        ModalDialog,
        {
          open,
          title,
          closeDisabled: busy,
          closeLabel: t ? t("console.close") : "Close",
          onClose: onCancel,
          footer: h(
            React.Fragment,
            null,
            h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: busy, onClick: onCancel }, cancelLabel || (t ? t("console.cancel") : "Cancel")),
            h(
              "button",
              {
                type: "button",
                className: `tiana-btn tiana-btn-small ${danger ? "tiana-btn-danger" : "tiana-btn-primary"}`,
                disabled: busy,
                onClick: onConfirm
              },
              busy ? t ? t("console.processing") : "Processing…" : confirmLabel || (t ? t("console.confirm") : "Confirm")
            )
          )
        },
        body ? h("p", { style: { margin: 0, fontSize: "13px", lineHeight: "20px", color: "var(--dsw-alias-label-secondary)" } }, body) : null,
        children,
        error ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, error) : null
      );
    }
    function DangerInstanceDeleteDialog({ open, title, body, targetName, confirmLabel, busy, error, onConfirm, onCancel, extra, t }) {
      const [typed, setTyped] = React.useState("");
      const [touched, setTouched] = React.useState(false);
      const inputId = React.useId();
      const errId = React.useId();
      React.useEffect(() => {
        if (open) {
          setTyped("");
          setTouched(false);
        }
      }, [open]);
      const matches = typed.trim() === String(targetName ?? "").trim();
      const showErr = touched && typed.length > 0 && !matches;
      return h(
        ModalDialog,
        {
          open,
          title,
          closeDisabled: busy,
          onClose: onCancel,
          footer: h(
            React.Fragment,
            null,
            h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: busy, onClick: onCancel }, t("console.cancel")),
            h(
              "button",
              {
                type: "button",
                className: "tiana-btn tiana-btn-danger tiana-btn-small",
                disabled: busy || !matches,
                onClick: () => matches && onConfirm()
              },
              busy ? t("console.deleting") : confirmLabel
            )
          )
        },
        h("p", { style: { margin: 0, fontSize: "13px", lineHeight: "20px", color: "var(--dsw-alias-label-secondary)" } }, body),
        h(
          "div",
          { className: "tiana-c-field" },
          h("label", { htmlFor: inputId }, `${t("danger.typeNameHint")}：`, h("strong", { className: "tiana-c-mono" }, targetName)),
          h("input", {
            id: inputId,
            className: "tiana-c-input",
            value: typed,
            disabled: busy,
            placeholder: targetName,
            "aria-invalid": showErr ? "true" : void 0,
            "aria-describedby": showErr ? errId : void 0,
            onBlur: () => setTouched(true),
            onChange: (e) => setTyped(e.target.value)
          }),
          showErr ? h("span", { id: errId, className: "tiana-c-field-error" }, t("danger.nameMismatch")) : null
        ),
        extra,
        error ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, error) : null
      );
    }
    function PageHeader({ title, subtitle, spaceName, showSpacePill, primaryAction, toolbar }) {
      return h(
        "header",
        { className: "tiana-c-header" },
        h(
          "div",
          { className: "tiana-c-header-top" },
          h(
            "div",
            { style: { minWidth: 0, flex: "1 1 240px" } },
            h(
              "div",
              { className: "tiana-c-title-row" },
              h("h1", { className: "tiana-c-title" }, title),
              showSpacePill && spaceName ? h("span", { className: "tiana-c-space-pill", title: spaceName }, spaceName) : null
            ),
            subtitle ? h("p", { className: "tiana-c-subtitle" }, subtitle) : null
          ),
          primaryAction ? h("div", { style: { flex: "none" } }, primaryAction) : null
        ),
        toolbar ? h("div", { className: "tiana-c-toolbar" }, toolbar) : null
      );
    }
    function StatusBadge({ tone = "muted", label }) {
      return h(
        "span",
        { className: `tiana-c-badge is-${tone}` },
        h("span", { className: "tiana-c-badge-dot", "aria-hidden": true }),
        label
      );
    }
    function CopyChip({ value, label, t }) {
      const [copied, setCopied] = React.useState(false);
      return h(
        "button",
        {
          type: "button",
          className: "tiana-btn tiana-btn-ghost tiana-btn-small",
          "aria-label": label || t("console.copy"),
          onClick: () => {
            void navigator.clipboard?.writeText(String(value ?? "")).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            }).catch(() => void 0);
          }
        },
        h(ConsoleIcon, { name: "copy", size: 13 }),
        copied ? t("console.copied") : t("console.copy")
      );
    }
    function SecretMaskInput({ id, value, onChange, disabled, placeholder, t, ariaLabel }) {
      const [visible, setVisible] = React.useState(false);
      return h(
        "div",
        { style: { display: "flex", gap: "6px", alignItems: "center" } },
        h("input", {
          id,
          type: visible ? "text" : "password",
          autoComplete: "off",
          className: "tiana-c-input tiana-c-mono",
          style: { flex: 1 },
          value,
          disabled,
          placeholder,
          "aria-label": ariaLabel,
          onChange: (e) => onChange(e.target.value)
        }),
        h(
          "button",
          {
            type: "button",
            className: "tiana-btn tiana-btn-ghost tiana-btn-small",
            disabled,
            "aria-label": visible ? t("console.hide") : t("console.show"),
            onClick: () => setVisible((v) => !v)
          },
          h(ConsoleIcon, { name: visible ? "eyeOff" : "eye", size: 14 }),
          visible ? t("console.hide") : t("console.show")
        )
      );
    }
    function ErrorBanner({ message, onRetry, retryLabel }) {
      if (!message) return null;
      return h(
        "div",
        { role: "alert", className: "tiana-c-alert is-error", style: { marginBottom: "12px" } },
        h("span", null, message),
        onRetry ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: onRetry }, retryLabel || "重试") : null
      );
    }
    function PaginationBar({ page, totalPages, hasNext, busy, onPrev, onNext, t }) {
      const hasPrev = page > 1;
      const canNext = totalPages ? page < totalPages : Boolean(hasNext);
      if (!hasPrev && !canNext) return null;
      return h(
        "nav",
        { className: "tiana-pagination tiana-tabular", "aria-label": t("pagination.label") },
        h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: busy || !hasPrev, onClick: onPrev }, t("pagination.previous")),
        h("span", null, totalPages ? `${page} / ${totalPages}` : `${t("pagination.page")} ${page}`),
        h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: busy || !canNext, onClick: onNext }, t("pagination.next"))
      );
    }
    function MiniLineChart({ title, unit = "", points = [], loading = false, error = "", onRetry, t }) {
      const uid = React.useId().replace(/:/g, "");
      const [activeIdx, setActiveIdx] = React.useState(null);
      if (loading) return h("div", { className: "tiana-c-panel" }, h("div", { className: "tiana-c-skeleton", style: { height: "140px" } }));
      if (error) return h("div", { className: "tiana-c-panel" }, h(ErrorBanner, { message: error, onRetry, retryLabel: t("console.retry") }));
      if (!Array.isArray(points) || points.length === 0) {
        return h(
          "div",
          { className: "tiana-c-panel" },
          h("div", { className: "tiana-c-panel-head" }, h("h3", { className: "tiana-c-panel-title" }, title)),
          h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("metrics.empty"))
        );
      }
      const values = points.map((p) => Number(p.value ?? 0));
      const minVal = Math.min(...values);
      const maxVal = Math.max(...values);
      const allZero = maxVal === 0 && minVal === 0;
      const span = maxVal - minVal || 1;
      const W = 520;
      const H = 120;
      const padX = 8;
      const padY = 12;
      const coords = points.map((p, idx) => {
        const x = padX + (points.length === 1 ? (W - padX * 2) / 2 : idx / (points.length - 1) * (W - padX * 2));
        const y = allZero ? H - padY : H - padY - (Number(p.value ?? 0) - minVal) / span * (H - padY * 2);
        return { x, y, raw: p };
      });
      const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
      const area = `${coords[0].x.toFixed(1)},${H - padY} ${polyline} ${coords.at(-1).x.toFixed(1)},${H - padY}`;
      const focused = activeIdx !== null ? coords[activeIdx] : coords.at(-1);
      return h(
        "div",
        { className: "tiana-c-panel" },
        h(
          "div",
          { className: "tiana-c-panel-head" },
          h("h3", { className: "tiana-c-panel-title" }, title),
          h(
            "span",
            { className: "tiana-tabular", style: { fontSize: "12px", color: "var(--dsw-alias-label-secondary)" }, "aria-live": "polite" },
            focused ? `${formatFullTime(focused.raw.timestamp)} · ${Number(focused.raw.value ?? 0).toLocaleString("zh-CN")}${unit ? ` ${unit}` : ""}` : ""
          )
        ),
        allZero ? h("p", { style: { margin: "0 0 6px", fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, t("metrics.zero")) : null,
        h(
          "svg",
          {
            viewBox: `0 0 ${W} ${H}`,
            style: { width: "100%", height: "120px", display: "block" },
            role: "img",
            "aria-label": `${title} 极值 ${minVal} 至 ${maxVal}${unit}`
          },
          h(
            "defs",
            null,
            h(
              "linearGradient",
              { id: `grad-${uid}`, x1: "0", y1: "0", x2: "0", y2: "1" },
              h("stop", { offset: "0%", stopColor: "var(--dsw-alias-brand-primary)", stopOpacity: "0.25" }),
              h("stop", { offset: "100%", stopColor: "var(--dsw-alias-brand-primary)", stopOpacity: "0.02" })
            )
          ),
          h("polygon", { points: area, fill: `url(#grad-${uid})` }),
          h("polyline", { points: polyline, fill: "none", stroke: "var(--dsw-alias-brand-primary)", strokeWidth: 2 }),
          ...coords.map(
            (c, idx) => h("circle", {
              key: idx,
              cx: c.x,
              cy: c.y,
              r: activeIdx === idx ? 4.5 : 2.5,
              fill: "var(--dsw-alias-brand-primary)",
              tabIndex: 0,
              role: "button",
              "aria-label": `${formatFullTime(c.raw.timestamp)}：${c.raw.value}${unit}`,
              onMouseEnter: () => setActiveIdx(idx),
              onFocus: () => setActiveIdx(idx),
              onMouseLeave: () => setActiveIdx(null)
            })
          )
        ),
        h(
          "div",
          { className: "tiana-tabular", style: { display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--dsw-alias-label-secondary)", marginTop: "4px" } },
          h("span", null, formatRelativeTime(points[0]?.timestamp, t)),
          h("span", null, `Min ${minVal}${unit} / Max ${maxVal}${unit}`),
          h("span", null, formatRelativeTime(points.at(-1)?.timestamp, t))
        )
      );
    }
    function SafeMarkdown({ markdown = "", t }) {
      const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
      const blocks = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (line.startsWith("```")) {
          const codeLines = [];
          i += 1;
          while (i < lines.length && !lines[i].startsWith("```")) {
            codeLines.push(lines[i]);
            i += 1;
          }
          i += 1;
          const codeText = codeLines.join("\n");
          blocks.push(
            h(
              "div",
              { key: `code-${i}`, className: "tiana-c-panel", style: { padding: "0", overflow: "hidden" } },
              h(
                "div",
                { style: { display: "flex", justifyContent: "flex-end", padding: "6px 10px", borderBottom: "1px solid var(--dsw-alias-border-l1)" } },
                h(CopyChip, { value: codeText, t })
              ),
              h("pre", { className: "tiana-c-mono", style: { margin: 0, padding: "10px 12px", overflowX: "auto", whiteSpace: "pre" } }, codeText)
            )
          );
        } else if (/^#{1,3}\s+/.test(line)) {
          const level = line.match(/^(#+)/)[1].length;
          const text = line.replace(/^#+\s+/, "");
          const tag = level === 1 ? "h2" : level === 2 ? "h3" : "h4";
          blocks.push(h(tag, { key: `h-${i}`, style: { margin: "14px 0 6px", fontSize: level === 1 ? "18px" : level === 2 ? "15px" : "13px", fontWeight: 600 } }, text));
          i += 1;
        } else if (/^[-*]\s+/.test(line)) {
          const items = [];
          while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
            items.push(lines[i].replace(/^[-*]\s+/, ""));
            i += 1;
          }
          blocks.push(h("ul", { key: `ul-${i}`, style: { margin: "6px 0", paddingLeft: "20px", fontSize: "13px", lineHeight: "21px" } }, ...items.map((item, idx) => h("li", { key: idx }, item))));
        } else if (line.trim() === "") {
          i += 1;
        } else {
          blocks.push(h("p", { key: `p-${i}`, style: { margin: "6px 0", fontSize: "13px", lineHeight: "21px", color: "var(--dsw-alias-label-secondary)", overflowWrap: "anywhere" } }, line));
          i += 1;
        }
      }
      return h("article", { style: { display: "flex", flexDirection: "column", gap: "4px" } }, ...blocks);
    }
    function TokenPanel({ instanceId, endpointId = "", title, spaceGeneration, t }) {
      const [items, setItems] = React.useState([]);
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const [createOpen, setCreateOpen] = React.useState(false);
      const [name, setName] = React.useState("");
      const [ttl, setTtl] = React.useState("3600");
      const [busy, setBusy] = React.useState(false);
      const [createdSecret, setCreatedSecret] = React.useState(null);
      const [revoking, setRevoking] = React.useState(null);
      const load = React.useCallback(async (signal) => {
        setLoading(true);
        setError("");
        try {
          const qs = new URLSearchParams({ id: instanceId });
          if (endpointId) qs.set("endpoint_id", endpointId);
          const data = await apiCall(`/api/tiana/tokens?${qs}`, { signal });
          setItems(Array.isArray(data?.items) ? data.items : []);
        } catch (e) {
          if (!signal?.aborted) setError(e.message);
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, [instanceId, endpointId]);
      React.useEffect(() => {
        const ac = new AbortController();
        setCreatedSecret(null);
        void load(ac.signal);
        return () => {
          ac.abort();
          setCreatedSecret(null);
        };
      }, [load, spaceGeneration]);
      async function handleCreate(e) {
        e.preventDefault();
        if (!name.trim() || busy) return;
        setBusy(true);
        setError("");
        try {
          const expiresAt = ttl === "-1" ? -1 : Math.floor(Date.now() / 1e3) + Number(ttl);
          const data = await apiCall("/api/tiana/tokens/create", {
            method: "POST",
            body: { id: instanceId, endpoint_id: endpointId, name: name.trim(), expires_at: expiresAt }
          });
          setCreateOpen(false);
          setName("");
          if (data?.token) setCreatedSecret(data.token);
          void load();
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      }
      async function handleRevoke() {
        if (!revoking || busy) return;
        setBusy(true);
        try {
          await apiCall("/api/tiana/tokens/revoke", {
            method: "POST",
            body: { id: instanceId, endpoint_id: endpointId, token_id: revoking.token_id || revoking.id }
          });
          setRevoking(null);
          void load();
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      }
      return h(
        "div",
        { className: "tiana-c-panel" },
        h(
          "div",
          { className: "tiana-c-panel-head" },
          h("h3", { className: "tiana-c-panel-title" }, title || t("tokens.title")),
          h(
            "button",
            { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
              setName("");
              setCreateOpen(true);
            } },
            h(ConsoleIcon, { name: "plus", size: 14 }),
            t("tokens.create")
          )
        ),
        h(ErrorBanner, { message: error, onRetry: () => void load(), retryLabel: t("console.retry") }),
        loading ? h("div", { className: "tiana-c-skeleton" }) : items.length === 0 ? h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("tokens.empty")) : h(
          "div",
          { className: "tiana-c-table-wrap" },
          h(
            "table",
            { className: "tiana-c-table" },
            h("thead", null, h("tr", null, h("th", null, t("tokens.name")), h("th", null, t("tokens.expires")), h("th", null, t("tokens.status")), h("th", null, ""))),
            h(
              "tbody",
              null,
              ...items.map(
                (tk) => h(
                  "tr",
                  { key: tk.token_id || tk.id },
                  h("td", null, tk.name || tk.token_id),
                  h("td", { className: "tiana-tabular" }, tk.expires_at === -1 ? t("tokens.neverExpires") : formatFullTime(tk.expires_at)),
                  h("td", null, h(StatusBadge, { tone: tk.revoked_at ? "muted" : "ok", label: tk.revoked_at ? t("tokens.revoked") : t("tokens.active") })),
                  h(
                    "td",
                    { style: { textAlign: "right" } },
                    !tk.revoked_at ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setRevoking(tk) }, t("tokens.revoke")) : null
                  )
                )
              )
            )
          )
        ),
        h(
          ModalDialog,
          {
            open: createOpen,
            title: t("tokens.create"),
            closeDisabled: busy,
            onClose: () => setCreateOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: busy, onClick: () => setCreateOpen(false) }, t("console.cancel")),
              h("button", { type: "submit", form: `create-tk-${instanceId}-${endpointId}`, className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: busy || !name.trim() }, busy ? t("console.creating") : t("tokens.create"))
            )
          },
          h(
            "form",
            { id: `create-tk-${instanceId}-${endpointId}`, onSubmit: handleCreate, style: { display: "flex", flexDirection: "column", gap: "12px" } },
            h("div", { className: "tiana-c-field" }, h("label", null, t("tokens.name")), h("input", { className: "tiana-c-input", value: name, onChange: (e) => setName(e.target.value), required: true })),
            h(
              "div",
              { className: "tiana-c-field" },
              h("label", null, t("tokens.expires")),
              h(
                "select",
                { className: "tiana-c-select", value: ttl, onChange: (e) => setTtl(e.target.value) },
                h("option", { value: "3600" }, t("console.ttl1h")),
                h("option", { value: "604800" }, t("console.ttl7d")),
                h("option", { value: "2592000" }, t("console.ttl30d")),
                h("option", { value: "-1" }, t("tokens.neverExpires"))
              )
            )
          )
        ),
        h(
          ModalDialog,
          {
            open: Boolean(createdSecret),
            title: t("tokens.createdTitle"),
            onClose: () => setCreatedSecret(null),
            footer: h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => setCreatedSecret(null) }, t("console.confirm"))
          },
          h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("tokens.createdHint")),
          h("code", { className: "tiana-c-mono", style: { padding: "10px", borderRadius: "8px", background: "var(--dsw-alias-bg-base)", border: "1px solid var(--dsw-alias-border-l1)", wordBreak: "break-all" } }, createdSecret || ""),
          h("div", null, h(CopyChip, { value: createdSecret || "", t }))
        ),
        h(ConfirmDialog, {
          open: Boolean(revoking),
          title: t("tokens.revokeTitle"),
          body: `${t("tokens.revokeBody")}（${revoking?.name || ""}）`,
          confirmLabel: t("tokens.revokeConfirm"),
          cancelLabel: t("console.cancel"),
          danger: true,
          busy,
          onConfirm: handleRevoke,
          onCancel: () => setRevoking(null)
        })
      );
    }
    function InstanceMetricsSection({ instanceId, branch = "main", spaceGeneration, t }) {
      const [range, setRange] = React.useState(3600);
      const [data, setData] = React.useState(null);
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const load = React.useCallback(async (signal) => {
        setLoading(true);
        setError("");
        try {
          const qs = new URLSearchParams({ id: instanceId, branch: branch || "main", range_seconds: String(range) });
          const result = await apiCall(`/api/tiana/instances/metrics?${qs}`, { signal });
          setData(result);
        } catch (e) {
          if (!signal?.aborted) setError(e.message || t("metrics.error"));
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, [instanceId, branch, range, t]);
      React.useEffect(() => {
        const ac = new AbortController();
        void load(ac.signal);
        return () => ac.abort();
      }, [load, spaceGeneration]);
      const series = Array.isArray(data?.series) ? data.series : [];
      return h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: "12px" } },
        h(
          "div",
          { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" } },
          h(
            "div",
            { className: "tiana-c-segmented" },
            ...[
              [3600, t("metrics.range.1h")],
              [21600, t("metrics.range.6h")],
              [86400, t("metrics.range.24h")],
              [604800, t("metrics.range.7d")]
            ].map(
              ([sec, label]) => h("button", { key: sec, type: "button", className: range === sec ? "is-active" : "", onClick: () => setRange(sec) }, label)
            )
          ),
          h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: loading, onClick: () => void load() }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh"))
        ),
        series.length > 0 ? h(
          "div",
          { className: "tiana-c-grid-2" },
          ...series.map(
            (s, idx) => h(MiniLineChart, {
              key: s.id || s.name || idx,
              title: s.label || s.name || `指标 ${idx + 1}`,
              unit: s.unit || "",
              points: Array.isArray(s.points) ? s.points : [],
              loading,
              error,
              onRetry: () => void load(),
              t
            })
          )
        ) : h(MiniLineChart, {
          title: t("metrics.title"),
          points: [],
          loading,
          error,
          onRetry: () => void load(),
          t
        })
      );
    }
    return {
      h,
      ConsoleIcon,
      apiCall,
      formatBytes,
      formatCompute,
      formatFullTime,
      formatRelativeTime,
      instanceStateMeta,
      isWriteSql,
      ModalDialog,
      ConfirmDialog,
      DangerInstanceDeleteDialog,
      TabBar,
      ScrollTableWrap,
      PageHeader,
      StatusBadge,
      CopyChip,
      SecretMaskInput,
      ErrorBanner,
      PaginationBar,
      MiniLineChart,
      SafeMarkdown,
      TokenPanel,
      InstanceMetricsSection
    };
  }

  // src/client/views/functions.js
  function createFunctionsView(React, ui) {
    const {
      h,
      ConsoleIcon,
      apiCall,
      formatBytes,
      formatCompute,
      formatFullTime,
      formatRelativeTime,
      instanceStateMeta,
      ModalDialog,
      ConfirmDialog,
      DangerInstanceDeleteDialog,
      PageHeader,
      StatusBadge,
      CopyChip,
      SecretMaskInput,
      ErrorBanner,
      PaginationBar,
      TabBar,
      ScrollTableWrap,
      TokenPanel,
      InstanceMetricsSection
    } = ui;
    const BUILD_STATUS_ZH = {
      queued: "等待构建",
      resolving: "准备依赖",
      compiling: "编译中",
      uploading: "上传中",
      publishing: "发布中",
      published: "已发布",
      failed: "失败",
      superseded: "已被新版本替代",
      deleted: "制品已删除",
      cancelled: "已取消"
    };
    return function FunctionsView({
      t,
      spaceGeneration,
      spaceName,
      showSpacePill,
      setDirty,
      confirmLeaveIfDirty,
      onNotice
    }) {
      const [viewMode, setViewMode] = React.useState("table");
      const [searchInput, setSearchInput] = React.useState("");
      const [search, setSearch] = React.useState("");
      const [groupId, setGroupId] = React.useState("");
      const [groups, setGroups] = React.useState([]);
      const [page, setPage] = React.useState(1);
      const [totalPages, setTotalPages] = React.useState(1);
      const [items, setItems] = React.useState([]);
      const [usageMap, setUsageMap] = React.useState({});
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const [createOpen, setCreateOpen] = React.useState(false);
      const [createName, setCreateName] = React.useState("");
      const [createNotes, setCreateNotes] = React.useState("");
      const [createBusy, setCreateBusy] = React.useState(false);
      const [createError, setCreateError] = React.useState("");
      const [selectedId, setSelectedId] = React.useState("");
      const [detail, setDetail] = React.useState(null);
      const [fnMeta, setFnMeta] = React.useState(null);
      const [detailLoading, setDetailLoading] = React.useState(false);
      const [detailError, setDetailError] = React.useState("");
      const [tab, setTab] = React.useState("overview");
      const [logsSegment, setLogsSegment] = React.useState("logs");
      const [editOpen, setEditOpen] = React.useState(false);
      const [editName, setEditName] = React.useState("");
      const [editNotes, setEditNotes] = React.useState("");
      const [actionBusy, setActionBusy] = React.useState(false);
      const [toggleTarget, setToggleTarget] = React.useState(null);
      const [deleteOpen, setDeleteOpen] = React.useState(false);
      const [deleteGit, setDeleteGit] = React.useState(false);
      const [deleteError, setDeleteError] = React.useState("");
      const [srcEntries, setSrcEntries] = React.useState([]);
      const [srcFile, setSrcFile] = React.useState("");
      const [srcContent, setSrcContent] = React.useState("");
      const [srcSaved, setSrcSaved] = React.useState("");
      const [srcCommit, setSrcCommit] = React.useState("");
      const [srcLoading, setSrcLoading] = React.useState(false);
      const [srcError, setSrcError] = React.useState("");
      const [builds, setBuilds] = React.useState([]);
      const [release, setRelease] = React.useState(null);
      const [runtime, setRuntime] = React.useState(null);
      const [buildsLoading, setBuildsLoading] = React.useState(false);
      const [buildLogModal, setBuildLogModal] = React.useState(null);
      const [buildLogText, setBuildLogText] = React.useState("");
      const [paramsList, setParamsList] = React.useState([]);
      const [paramsDirty, setParamsDirty] = React.useState(false);
      const [paramsAppStatus, setParamsAppStatus] = React.useState("");
      const [cors, setCors] = React.useState({ origins: [], methods: [], headers: [], expose_headers: [] });
      const [svcCfg, setSvcCfg] = React.useState(null);
      const [cfgOpenAdv, setCfgOpenAdv] = React.useState(false);
      const [cfgLoading, setCfgLoading] = React.useState(false);
      const [cfgError, setCfgError] = React.useState("");
      const [logStream, setLogStream] = React.useState("");
      const [logItems, setLogItems] = React.useState([]);
      const [logLoading, setLogLoading] = React.useState(false);
      const [logError, setLogError] = React.useState("");
      const [invMethod, setInvMethod] = React.useState("GET");
      const [invPath, setInvPath] = React.useState("/");
      const [invAuthMode, setInvAuthMode] = React.useState("account");
      const [invCustomToken, setInvCustomToken] = React.useState("");
      const [invBody, setInvBody] = React.useState("");
      const [invResp, setInvResp] = React.useState(null);
      const [invBusy, setInvBusy] = React.useState(false);
      const [invError, setInvError] = React.useState("");
      const clearInvokeSecrets = React.useCallback(() => {
        setInvCustomToken("");
        setInvResp(null);
        setInvError("");
      }, []);
      const loadList = React.useCallback(async (p = page, q = search, g = groupId, signal) => {
        setLoading(true);
        setError("");
        try {
          const qs = new URLSearchParams({ engine: "function", page: String(p), page_size: "20" });
          if (q) qs.set("search", q);
          if (g) qs.set("group_id", g);
          const [data, grp] = await Promise.all([
            apiCall(`/api/tiana/instances?${qs}`, { signal }),
            apiCall("/api/tiana/groups?page=1&page_size=50", { signal }).catch(() => ({ items: [] }))
          ]);
          if (signal?.aborted) return;
          const list = Array.isArray(data?.items) ? data.items : [];
          setItems(list);
          setTotalPages(Math.max(1, Number(data?.total_pages || 1)));
          setGroups(Array.isArray(grp?.items) ? grp.items : []);
          if (list.length > 0) {
            const uqs = new URLSearchParams();
            for (const it of list) uqs.append("instance_id", it.id);
            apiCall(`/api/tiana/usage?${uqs}`, { signal }).then((u) => {
              if (signal?.aborted) return;
              const map = {};
              for (const row of u?.instances ?? []) map[row.instance_id] = row;
              setUsageMap(map);
            }).catch(() => void 0);
          }
        } catch (e) {
          if (!signal?.aborted) setError(e.message || "无法加载后端服务列表，请重试。");
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, [page, search, groupId]);
      const loadDetail = React.useCallback(async (id, signal) => {
        setDetailLoading(true);
        setDetailError("");
        try {
          const [d, f] = await Promise.all([
            apiCall(`/api/tiana/instances/detail?id=${encodeURIComponent(id)}`, { signal }),
            apiCall(`/api/tiana/functions/detail?id=${encodeURIComponent(id)}`, { signal }).catch(() => null)
          ]);
          if (signal?.aborted) return;
          setDetail(d);
          setFnMeta(f);
        } catch (e) {
          if (!signal?.aborted) setDetailError(e.status === 404 ? t("fn.notFound") : e.message);
        } finally {
          if (!signal?.aborted) setDetailLoading(false);
        }
      }, [t]);
      React.useEffect(() => {
        const ac = new AbortController();
        setSelectedId("");
        setDetail(null);
        setTab("overview");
        setDirty?.(false);
        clearInvokeSecrets();
        setPage(1);
        setSearch("");
        setSearchInput("");
        setGroupId("");
        void loadList(1, "", "", ac.signal);
        return () => {
          ac.abort();
          setDirty?.(false);
          clearInvokeSecrets();
        };
      }, [spaceGeneration]);
      React.useEffect(() => {
        if (!selectedId) return;
        if (tab !== "invoke") clearInvokeSecrets();
        const ac = new AbortController();
        if (tab === "source") {
          setSrcLoading(true);
          setSrcError("");
          apiCall(`/api/tiana/functions/source/list?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).then((d) => {
            if (ac.signal.aborted) return;
            setSrcEntries(Array.isArray(d?.entries) ? d.entries : []);
            setSrcCommit(d?.commit || "");
          }).catch((e) => {
            if (!ac.signal.aborted) setSrcError(e.message);
          }).finally(() => {
            if (!ac.signal.aborted) setSrcLoading(false);
          });
        } else if (tab === "builds") {
          setBuildsLoading(true);
          Promise.all([
            apiCall(`/api/tiana/functions/builds?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }),
            apiCall(`/api/tiana/functions/release?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null),
            apiCall(`/api/tiana/functions/runtime?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null)
          ]).then(([b, rel, rt]) => {
            if (ac.signal.aborted) return;
            setBuilds(Array.isArray(b?.items) ? b.items : []);
            setRelease(rel);
            setRuntime(rt);
          }).catch(() => void 0).finally(() => {
            if (!ac.signal.aborted) setBuildsLoading(false);
          });
        } else if (tab === "config") {
          setCfgLoading(true);
          setCfgError("");
          Promise.all([
            apiCall(`/api/tiana/functions/parameters?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }),
            apiCall(`/api/tiana/functions/cors?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null),
            apiCall(`/api/tiana/functions/service-config?id=${encodeURIComponent(selectedId)}`, { signal: ac.signal }).catch(() => null)
          ]).then(([p, c, s]) => {
            if (ac.signal.aborted) return;
            const entries = Object.entries(p?.parameters ?? {}).map(([name, val]) => ({ name, kind: val.kind || "plain", value: val.value || "" }));
            setParamsList(entries);
            setParamsDirty(false);
            setDirty?.(false);
            if (c?.cors) setCors(c.cors);
            if (s) setSvcCfg(s);
          }).catch((e) => {
            if (!ac.signal.aborted) setCfgError(e.message);
          }).finally(() => {
            if (!ac.signal.aborted) setCfgLoading(false);
          });
        } else if (tab === "logsMetrics" && logsSegment === "logs") {
          setLogLoading(true);
          setLogError("");
          const end = /* @__PURE__ */ new Date();
          const start = new Date(end.getTime() - 30 * 60 * 1e3);
          const qs = new URLSearchParams({ id: selectedId, start: start.toISOString(), end: end.toISOString() });
          if (logStream) qs.set("stream", logStream);
          apiCall(`/api/tiana/functions/runtime-logs?${qs}`, { signal: ac.signal }).then((d) => {
            if (!ac.signal.aborted) setLogItems(Array.isArray(d?.items) ? d.items : []);
          }).catch((e) => {
            if (!ac.signal.aborted) setLogError(e.message);
          }).finally(() => {
            if (!ac.signal.aborted) setLogLoading(false);
          });
        }
        return () => ac.abort();
      }, [selectedId, tab, logsSegment, logStream]);
      function switchTab(next) {
        if (next === tab) return;
        confirmLeaveIfDirty(() => {
          setDirty?.(false);
          setParamsDirty(false);
          clearInvokeSecrets();
          setTab(next);
        });
      }
      function goBack() {
        confirmLeaveIfDirty(() => {
          setDirty?.(false);
          setParamsDirty(false);
          clearInvokeSecrets();
          setSelectedId("");
          setDetail(null);
        });
      }
      async function handleCreate(e) {
        e.preventDefault();
        if (!createName.trim() || createBusy) return;
        setCreateBusy(true);
        setCreateError("");
        try {
          const res = await apiCall("/api/tiana/instances/create", {
            method: "POST",
            body: { display_name: createName.trim(), notes: createNotes.trim(), engine: "function", product_family: "agentic" }
          });
          setCreateOpen(false);
          setCreateName("");
          setCreateNotes("");
          onNotice?.("已提交后端服务创建任务。");
          if (res?.instance_id) {
            setSelectedId(res.instance_id);
            setTab("overview");
            void loadDetail(res.instance_id);
          } else {
            void loadList(1, search, groupId);
          }
        } catch (err) {
          setCreateError(err.message);
        } finally {
          setCreateBusy(false);
        }
      }
      async function handleSaveParams() {
        setActionBusy(true);
        setCfgError("");
        try {
          const map = {};
          for (const row of paramsList) {
            if (!row.name.trim()) throw new Error("参数名称不能为空。");
            map[row.name.trim()] = { kind: row.kind, value: row.value };
          }
          const res = await apiCall("/api/tiana/functions/parameters/save", {
            method: "POST",
            body: { id: selectedId, parameters: map }
          });
          setParamsDirty(false);
          setDirty?.(false);
          setParamsAppStatus(res?.application || "applied");
          onNotice?.("参数配置已保存。");
        } catch (err) {
          setCfgError(err.message);
        } finally {
          setActionBusy(false);
        }
      }
      async function handleSaveSource() {
        if (!srcFile) return;
        setActionBusy(true);
        setSrcError("");
        try {
          const res = await apiCall("/api/tiana/functions/source/save", {
            method: "POST",
            body: { id: selectedId, parent: srcCommit, files: { [srcFile]: srcContent } }
          });
          setSrcSaved(srcContent);
          if (res?.commit) setSrcCommit(res.commit);
          setDirty?.(false);
          onNotice?.("源码更改已保存。");
        } catch (err) {
          setSrcError(err.message);
        } finally {
          setActionBusy(false);
        }
      }
      async function handleInvoke(e) {
        e.preventDefault();
        if (invBusy) return;
        setInvBusy(true);
        setInvError("");
        try {
          const res = await apiCall("/api/tiana/functions/invoke", {
            method: "POST",
            body: {
              id: selectedId,
              method: invMethod,
              path: invPath || "/",
              body: invBody || void 0,
              custom_token: invAuthMode === "custom" ? invCustomToken : ""
            }
          });
          setInvResp(res);
        } catch (err) {
          setInvError(err.message);
        } finally {
          setInvBusy(false);
        }
      }
      if (selectedId) {
        const inst = detail?.instance;
        const srcDirty = srcFile && srcContent !== srcSaved;
        const alreadyPublished = Boolean(srcCommit && release?.published?.build_commit && srcCommit === release.published.build_commit);
        return h(
          "div",
          { className: "tiana-console-wrap" },
          h(
            "button",
            { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginBottom: "12px" }, onClick: goBack },
            h(ConsoleIcon, { name: "arrowLeft", size: 14 }),
            t("fn.title")
          ),
          detailLoading ? h("div", { className: "tiana-c-skeleton", style: { height: "160px" } }) : detailError || !inst ? h(ErrorBanner, { message: detailError || t("fn.notFound"), onRetry: () => void loadDetail(selectedId), retryLabel: t("console.retry") }) : h(
            React.Fragment,
            null,
            h(
              "div",
              { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" } },
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", minWidth: 0 } },
                h("h1", { className: "tiana-c-title", style: { fontSize: "20px" } }, inst.display_name),
                h(StatusBadge, instanceStateMeta(inst, t))
              ),
              h(
                "div",
                { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
                inst.product_state === "ACTIVE" && inst.enabled !== false ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                  void apiCall("/api/tiana/functions/sleep", { method: "POST", body: { id: inst.id } }).then(() => onNotice?.(t("fn.sleepDone"))).catch((e) => onNotice?.(e.message));
                } }, t("fn.sleep")) : null,
                inst.product_state === "ACTIVE" ? h("button", { type: "button", className: "tiana-btn tiana-btn-warn tiana-btn-small", disabled: inst.deletion_pending || !inst.enabled && inst.access?.admin_blocked, onClick: () => setToggleTarget(!inst.enabled) }, inst.enabled ? t("console.disable") : t("console.enable")) : null,
                h("button", { type: "button", className: "tiana-btn tiana-btn-danger tiana-btn-small", disabled: inst.deletion_pending, onClick: () => {
                  setDeleteError("");
                  setDeleteGit(false);
                  setDeleteOpen(true);
                } }, t("fn.deleteBtn"))
              )
            ),
            h("div", { style: { display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" } }, h("code", { className: "tiana-c-mono", style: { color: "var(--dsw-alias-label-secondary)" } }, inst.id), h(CopyChip, { value: inst.id, t })),
            // 7 concise tabs
            h(TabBar, {
              ariaLabel: t("fn.title"),
              activeId: tab,
              onSelect: switchTab,
              tabs: [
                { id: "overview", label: t("fn.tab.overview") },
                { id: "source", label: t("fn.tab.source") },
                { id: "builds", label: t("fn.tab.builds") },
                { id: "config", label: t("fn.tab.config") },
                { id: "connection", label: t("fn.tab.connection") },
                { id: "logsMetrics", label: t("fn.tab.logsMetrics") },
                { id: "invoke", label: t("fn.tab.invoke") }
              ]
            }),
            tab === "overview" ? h(
              "div",
              { className: "tiana-c-panel" },
              h(
                "div",
                { className: "tiana-c-panel-head" },
                h("h3", { className: "tiana-c-panel-title" }, t("console.basicInfo")),
                h(
                  "div",
                  { style: { display: "flex", gap: "6px" } },
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => void loadDetail(selectedId) }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh")),
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                    setEditName(inst.display_name || "");
                    setEditNotes(inst.notes || "");
                    setEditOpen(true);
                  } }, t("console.edit"))
                )
              ),
              h(
                "div",
                { className: "tiana-c-kv" },
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.nameLabel")), h("span", { className: "tiana-c-kv-val" }, inst.display_name)),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.notesLabel")), h("span", { className: "tiana-c-kv-val" }, inst.notes || t("console.noNotes"))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.groupLabel")), h("span", { className: "tiana-c-kv-val" }, inst.group_name || t("console.ungrouped"))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.createdAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(inst.created_at))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.updatedAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(inst.updated_at))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.lastErrorLabel")), h("span", { className: "tiana-c-kv-val" }, inst.last_error_message || t("console.none")))
              )
            ) : tab === "source" ? h(
              "div",
              { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "12px" } },
              h(
                "div",
                { className: "tiana-c-panel-head", style: { marginBottom: 0 } },
                h("h3", { className: "tiana-c-panel-title" }, t("console.sourceEdit")),
                h(
                  "div",
                  { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: !srcDirty || actionBusy, onClick: handleSaveSource }, actionBusy ? t("console.saving") : t("fn.source.save")),
                  h(
                    "button",
                    {
                      type: "button",
                      className: "tiana-btn tiana-btn-primary tiana-btn-small",
                      disabled: !srcCommit || Boolean(srcDirty) || alreadyPublished || actionBusy,
                      title: srcDirty ? t("fn.source.dirtyHint") : alreadyPublished ? t("fn.source.upToDate") : "",
                      onClick: () => {
                        void apiCall("/api/tiana/functions/builds/submit", { method: "POST", body: { id: selectedId, source_commit: srcCommit } }).then(() => {
                          onNotice?.("已提交构建与发布任务。");
                          setTab("builds");
                        }).catch((e) => setSrcError(e.message));
                      }
                    },
                    t("fn.source.publish")
                  )
                )
              ),
              h(ErrorBanner, { message: srcError }),
              srcLoading ? h("div", { className: "tiana-c-skeleton", style: { height: "160px" } }) : h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: "10px" } },
                h(
                  "div",
                  { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
                  ...srcEntries.filter((e) => e.kind !== "directory").map(
                    (entry) => h(
                      "button",
                      {
                        key: entry.name,
                        type: "button",
                        className: `tiana-btn tiana-btn-small ${srcFile === entry.name ? "tiana-btn-primary" : "tiana-btn-ghost"}`,
                        onClick: () => {
                          apiCall(`/api/tiana/functions/source/file?id=${encodeURIComponent(selectedId)}&path=${encodeURIComponent(entry.name)}`).then((d) => {
                            const txt = typeof d?.content === "string" ? d.content : d?.raw || "";
                            setSrcFile(entry.name);
                            setSrcContent(txt);
                            setSrcSaved(txt);
                            setDirty?.(false);
                          }).catch((e) => setSrcError(e.message));
                        }
                      },
                      entry.name
                    )
                  )
                ),
                h("textarea", {
                  className: "tiana-sql-editor",
                  style: { minHeight: "220px" },
                  "aria-label": t("console.sourceEdit"),
                  value: srcContent,
                  placeholder: srcFile ? "" : t("console.sourcePlaceholder"),
                  disabled: !srcFile,
                  onChange: (e) => {
                    setSrcContent(e.target.value);
                    setDirty?.(e.target.value !== srcSaved);
                  }
                })
              )
            ) : tab === "builds" ? h(
              "div",
              { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "12px" } },
              h(
                "div",
                { style: { display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "13px" } },
                h("span", null, `${t("fn.builds.published")}：`, h("strong", { className: "tiana-tabular" }, release?.published ? `v${release.published.sequence}` : t("fn.builds.notPublished"))),
                h("span", null, `${t("fn.builds.running")}：`, h("strong", { className: "tiana-tabular" }, runtime?.running ? `v${runtime.running.sequence}` : t("fn.builds.sleeping")))
              ),
              buildsLoading ? h("div", { className: "tiana-c-skeleton" }) : builds.length === 0 ? h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, t("fn.builds.empty")) : h(
                ScrollTableWrap,
                null,
                h(
                  "table",
                  { className: "tiana-c-table" },
                  h("thead", null, h("tr", null, h("th", null, t("console.buildVersion")), h("th", null, t("console.statusLabel")), h("th", null, t("console.buildArtifactSize")), h("th", null, t("console.buildSubmittedAt")), h("th", null, t("console.actionsCol")))),
                  h(
                    "tbody",
                    null,
                    ...builds.map(
                      (b) => h(
                        "tr",
                        { key: b.id },
                        h("td", { className: "tiana-tabular" }, `v${b.sequence}`),
                        h("td", null, BUILD_STATUS_ZH[b.status] || b.status),
                        h("td", { className: "tiana-tabular" }, formatBytes(b.artifact_size)),
                        h("td", { className: "tiana-tabular" }, formatFullTime(b.created_at)),
                        h(
                          "td",
                          null,
                          h("button", {
                            type: "button",
                            className: "tiana-btn tiana-btn-ghost tiana-btn-small",
                            onClick: () => {
                              setBuildLogModal(b);
                              setBuildLogText(t("console.loading"));
                              apiCall(`/api/tiana/functions/builds/logs?id=${encodeURIComponent(selectedId)}&submission=${encodeURIComponent(b.id)}`).then((d) => setBuildLogText(d?.text || "暂无构建日志")).catch((e) => setBuildLogText(e.message));
                            }
                          }, t("fn.builds.viewLog"))
                        )
                      )
                    )
                  )
                )
              )
            ) : tab === "config" ? h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "14px" } },
              h(ErrorBanner, { message: cfgError }),
              cfgLoading ? h("div", { className: "tiana-c-skeleton" }) : h(
                React.Fragment,
                null,
                h(
                  "div",
                  { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "10px" } },
                  h(
                    "div",
                    { className: "tiana-c-panel-head", style: { marginBottom: 0 } },
                    h("h3", { className: "tiana-c-panel-title" }, t("fn.config.params")),
                    h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                      setParamsList((prev) => [...prev, { name: "", kind: "plain", value: "" }]);
                      setParamsDirty(true);
                      setDirty?.(true);
                    } }, h(ConsoleIcon, { name: "plus", size: 14 }), t("fn.config.addParam"))
                  ),
                  ...paramsList.map(
                    (row, idx) => h(
                      "div",
                      { key: idx, className: "tiana-fn-param-row" },
                      h("input", { className: "tiana-c-input tiana-c-mono", placeholder: "参数名", value: row.name, onChange: (e) => {
                        setParamsList((p) => p.map((r, i) => i === idx ? { ...r, name: e.target.value } : r));
                        setParamsDirty(true);
                        setDirty?.(true);
                      } }),
                      h("select", { className: "tiana-c-select", value: row.kind, onChange: (e) => {
                        setParamsList((p) => p.map((r, i) => i === idx ? { ...r, kind: e.target.value } : r));
                        setParamsDirty(true);
                        setDirty?.(true);
                      } }, h("option", { value: "plain" }, t("fn.config.plain")), h("option", { value: "secret" }, t("fn.config.secret"))),
                      h("input", { className: "tiana-c-input tiana-c-mono", placeholder: row.kind === "secret" ? "密钥名称" : "参数值", value: row.value, onChange: (e) => {
                        setParamsList((p) => p.map((r, i) => i === idx ? { ...r, value: e.target.value } : r));
                        setParamsDirty(true);
                        setDirty?.(true);
                      } }),
                      h("button", { type: "button", className: "tiana-icon-btn is-danger", "aria-label": "删除参数", onClick: () => {
                        setParamsList((p) => p.filter((_, i) => i !== idx));
                        setParamsDirty(true);
                        setDirty?.(true);
                      } }, h(ConsoleIcon, { name: "trash", size: 14 }))
                    )
                  ),
                  h(
                    "div",
                    { style: { display: "flex", justifyContent: "flex-end", gap: "8px", alignItems: "center" } },
                    paramsAppStatus ? h("span", { style: { fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, paramsAppStatus === "applied" ? "配置已生效" : "已保存，下次启动生效") : null,
                    h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: !paramsDirty || actionBusy, onClick: handleSaveParams }, actionBusy ? t("console.saving") : t("fn.config.saveParams"))
                  )
                ),
                h(
                  "div",
                  { className: "tiana-c-panel" },
                  h("button", { type: "button", className: "tiana-c-link-btn", style: { display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center" }, "aria-expanded": cfgOpenAdv, onClick: () => setCfgOpenAdv((v) => !v) }, t("fn.config.advanced"), h(ConsoleIcon, { name: "chevronDown", size: 14 })),
                  cfgOpenAdv && svcCfg ? h(
                    "div",
                    { style: { marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" } },
                    h("label", { style: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" } }, h("input", { type: "checkbox", checked: Boolean(svcCfg.port_health_check), onChange: (e) => setSvcCfg((s) => ({ ...s, port_health_check: e.target.checked })) }), t("fn.config.portHealth")),
                    h("div", { style: { display: "flex", justifyContent: "flex-end" } }, h("button", {
                      type: "button",
                      className: "tiana-btn tiana-btn-primary tiana-btn-small",
                      onClick: () => {
                        void apiCall("/api/tiana/functions/service-config/save", {
                          method: "POST",
                          body: { id: selectedId, port_health_check: svcCfg.port_health_check, max_requests: svcCfg.max_requests, max_connections: svcCfg.max_connections, expected_config_revision: svcCfg.config_revision }
                        }).then((next) => {
                          setSvcCfg(next);
                          onNotice?.("高级配置已保存，下次启动生效。");
                        }).catch((e) => setCfgError(e.message));
                      }
                    }, t("console.save")))
                  ) : null
                )
              )
            ) : tab === "connection" ? h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "14px" } },
              h(
                "div",
                { className: "tiana-c-panel" },
                h("h3", { className: "tiana-c-panel-title", style: { marginBottom: "10px" } }, t("console.fnAddress")),
                h(
                  "div",
                  { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                  h("code", { className: "tiana-c-mono" }, inst.endpoint_id ? `https://${inst.endpoint_id}.db.service.tianacloud.com` : t("console.readyAfterAssign")),
                  inst.endpoint_id ? h(CopyChip, { value: `https://${inst.endpoint_id}.db.service.tianacloud.com`, t }) : null
                )
              ),
              h(TokenPanel, { instanceId: inst.id, spaceGeneration, t })
            ) : tab === "logsMetrics" ? h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "12px" } },
              h(
                "div",
                { className: "tiana-c-segmented", role: "tablist", "aria-label": t("fn.tab.logsMetrics") },
                h("button", { type: "button", role: "tab", "aria-selected": logsSegment === "logs", className: logsSegment === "logs" ? "is-active" : "", onClick: () => setLogsSegment("logs") }, t("fn.logs.segmentLogs")),
                h("button", { type: "button", role: "tab", "aria-selected": logsSegment === "metrics", className: logsSegment === "metrics" ? "is-active" : "", onClick: () => setLogsSegment("metrics") }, t("fn.logs.segmentMetrics"))
              ),
              logsSegment === "logs" ? h(
                "div",
                { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "10px" } },
                h(
                  "div",
                  { className: "tiana-c-toolbar" },
                  h("select", { className: "tiana-c-select", "aria-label": "输出流", value: logStream, onChange: (e) => setLogStream(e.target.value) }, h("option", { value: "" }, t("fn.logs.allStreams")), h("option", { value: "stdout" }, "stdout"), h("option", { value: "stderr" }, "stderr"))
                ),
                h("p", { style: { margin: 0, fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, t("fn.logs.hint")),
                h(ErrorBanner, { message: logError }),
                logLoading ? h("div", { className: "tiana-c-skeleton" }) : logItems.length === 0 ? h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, t("fn.logs.empty")) : h(
                  "div",
                  { className: "tiana-scroll-box", style: { border: "1px solid var(--dsw-alias-border-l1)", borderRadius: "8px" } },
                  ...logItems.map(
                    (row, idx) => h("div", { key: idx, style: { padding: "8px 10px", borderBottom: "1px solid var(--dsw-alias-border-l1)", fontSize: "12px" } }, h("div", { className: "tiana-c-mono tiana-tabular", style: { fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, `${formatFullTime(row.timestamp)} · ${row.stream}`), h("pre", { className: "tiana-c-mono", style: { margin: "4px 0 0", whiteSpace: "pre-wrap", wordBreak: "break-all" } }, row.message))
                  )
                )
              ) : h(InstanceMetricsSection, { instanceId: inst.id, branch: "main", spaceGeneration, t })
            ) : (
              // Invoke Tab
              h(
                "div",
                { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "12px" } },
                h(
                  "form",
                  { onSubmit: handleInvoke, style: { display: "flex", flexDirection: "column", gap: "10px" } },
                  h(
                    "div",
                    { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
                    h("select", { className: "tiana-c-select", "aria-label": "请求方法", value: invMethod, onChange: (e) => setInvMethod(e.target.value) }, ...["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => h("option", { key: m, value: m }, m))),
                    h("input", { className: "tiana-c-input tiana-c-mono", style: { flex: 1, minWidth: "180px" }, "aria-label": "请求路径", value: invPath, onChange: (e) => setInvPath(e.target.value), placeholder: "/health" }),
                    h("button", { type: "submit", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: invBusy }, invBusy ? t("fn.invoke.sending") : t("fn.invoke.send"))
                  ),
                  h(
                    "div",
                    { style: { display: "flex", gap: "12px", flexWrap: "wrap", fontSize: "12px" } },
                    h("label", { style: { display: "inline-flex", alignItems: "center", gap: "5px" } }, h("input", { type: "radio", name: "tiana-fn-invoke-auth", checked: invAuthMode === "account", onChange: () => {
                      setInvAuthMode("account");
                      setInvCustomToken("");
                    } }), t("fn.invoke.authAccount")),
                    h("label", { style: { display: "inline-flex", alignItems: "center", gap: "5px" } }, h("input", { type: "radio", name: "tiana-fn-invoke-auth", checked: invAuthMode === "custom", onChange: () => setInvAuthMode("custom") }), t("fn.invoke.authCustom"))
                  ),
                  invAuthMode === "custom" ? h("div", { className: "tiana-c-field" }, h("label", null, t("fn.invoke.customToken")), h(SecretMaskInput, { value: invCustomToken, onChange: setInvCustomToken, placeholder: "输入访问凭据", t, ariaLabel: t("fn.invoke.customToken") })) : null,
                  invMethod !== "GET" ? h("textarea", { className: "tiana-sql-editor", style: { minHeight: "90px" }, value: invBody, onChange: (e) => setInvBody(e.target.value), placeholder: "请求体（JSON 或纯文本）" }) : null
                ),
                h(ErrorBanner, { message: invError }),
                invResp ? h(
                  "div",
                  { style: { borderTop: "1px solid var(--dsw-alias-border-l1)", paddingTop: "10px" } },
                  h("div", { className: "tiana-tabular", style: { display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" } }, h("strong", null, `HTTP ${invResp.status} ${invResp.statusText} · ${invResp.durationMs} ms`), h(CopyChip, { value: invResp.body || "", t })),
                  invResp.truncated ? h("div", { className: "tiana-c-alert is-warn", style: { marginBottom: "6px" } }, t("fn.invoke.truncated")) : null,
                  h("pre", { className: "tiana-c-mono tiana-scroll-box", style: { margin: 0, padding: "10px", borderRadius: "8px", background: "var(--dsw-alias-bg-base)", border: "1px solid var(--dsw-alias-border-l1)", whiteSpace: "pre-wrap", wordBreak: "break-all" } }, invResp.body || t("console.emptyResp"))
                ) : null
              )
            ),
            // Modals
            h(
              ModalDialog,
              { open: Boolean(buildLogModal), title: buildLogModal ? `构建日志 · v${buildLogModal.sequence}` : "", size: "lg", onClose: () => setBuildLogModal(null) },
              h("pre", { className: "tiana-c-mono tiana-scroll-box", style: { margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-all" } }, buildLogText)
            ),
            h(
              ModalDialog,
              {
                open: editOpen,
                title: t("console.edit"),
                closeDisabled: actionBusy,
                onClose: () => setEditOpen(false),
                footer: h(
                  React.Fragment,
                  null,
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setEditOpen(false) }, t("console.cancel")),
                  h("button", {
                    type: "button",
                    className: "tiana-btn tiana-btn-primary tiana-btn-small",
                    disabled: actionBusy || !editName.trim(),
                    onClick: () => {
                      setActionBusy(true);
                      apiCall("/api/tiana/instances/edit", { method: "POST", body: { id: inst.id, revision: detail.revision, display_name: editName.trim(), notes: editNotes.trim() } }).then((next) => {
                        setDetail(next);
                        setEditOpen(false);
                        onNotice?.("信息已更新。");
                      }).catch((e) => onNotice?.(e.message)).finally(() => setActionBusy(false));
                    }
                  }, t("console.save"))
                )
              },
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: editName, onChange: (e) => setEditName(e.target.value) })),
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.notesLabel")), h("textarea", { className: "tiana-c-textarea", rows: 3, value: editNotes, onChange: (e) => setEditNotes(e.target.value) }))
            ),
            h(ConfirmDialog, {
              open: toggleTarget !== null,
              title: toggleTarget ? t("console.enableFn") : t("console.disableFn"),
              body: toggleTarget ? "启用后服务将重新接收请求。" : "停用后服务将停止接收新请求，重新启用后才能访问。",
              confirmLabel: toggleTarget ? t("console.enableFn") : t("console.disableFn"),
              cancelLabel: t("console.cancel"),
              danger: !toggleTarget,
              busy: actionBusy,
              onConfirm: () => {
                setActionBusy(true);
                apiCall("/api/tiana/instances/enabled", { method: "POST", body: { id: inst.id, enabled: toggleTarget } }).then(() => {
                  setToggleTarget(null);
                  void loadDetail(inst.id);
                }).catch((e) => onNotice?.(e.message)).finally(() => setActionBusy(false));
              },
              onCancel: () => setToggleTarget(null)
            }),
            h(DangerInstanceDeleteDialog, {
              open: deleteOpen,
              title: t("fn.deleteTitle"),
              body: t("fn.deleteBody"),
              targetName: inst.display_name,
              confirmLabel: t("fn.deleteBtn"),
              busy: actionBusy,
              error: deleteError,
              t,
              extra: fnMeta?.can_delete_source_git ? h("label", { style: { display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" } }, h("input", { type: "checkbox", checked: deleteGit, onChange: (e) => setDeleteGit(e.target.checked) }), t("fn.deleteWithGit")) : null,
              onConfirm: () => {
                setActionBusy(true);
                setDeleteError("");
                apiCall("/api/tiana/instances/delete", { method: "POST", body: { id: inst.id, delete_git: deleteGit } }).then(() => {
                  setDeleteOpen(false);
                  onNotice?.("已提交删除任务。");
                  setSelectedId("");
                  void loadList(1, search, groupId);
                }).catch((e) => setDeleteError(e.message)).finally(() => setActionBusy(false));
              },
              onCancel: () => setDeleteOpen(false)
            })
          )
        );
      }
      return h(
        "div",
        { className: "tiana-console-wrap" },
        h(PageHeader, {
          title: t("fn.title"),
          subtitle: t("fn.subtitle"),
          spaceName,
          showSpacePill,
          primaryAction: h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
            setCreateError("");
            setCreateOpen(true);
          } }, h(ConsoleIcon, { name: "plus", size: 14 }), t("fn.create")),
          toolbar: h(
            React.Fragment,
            null,
            h(
              "form",
              { onSubmit: (e) => {
                e.preventDefault();
                setSearch(searchInput.trim());
                setPage(1);
                void loadList(1, searchInput.trim(), groupId);
              }, style: { display: "flex", gap: "6px" } },
              h("input", { className: "tiana-c-input", style: { width: "210px" }, placeholder: t("console.search"), "aria-label": t("console.search"), value: searchInput, onChange: (e) => setSearchInput(e.target.value) })
            ),
            h(
              "select",
              { className: "tiana-c-select", "aria-label": t("console.groupLabel"), value: groupId, onChange: (e) => {
                setGroupId(e.target.value);
                setPage(1);
                void loadList(1, search, e.target.value);
              } },
              h("option", { value: "" }, t("console.allGroups")),
              h("option", { value: "_" }, t("console.ungrouped")),
              ...groups.map((g) => h("option", { key: g.id, value: g.id }, g.name))
            ),
            h("button", { type: "button", className: "tiana-icon-btn", "aria-label": t("console.tableView"), onClick: () => setViewMode("table") }, h(ConsoleIcon, { name: "list", size: 14 })),
            h("button", { type: "button", className: "tiana-icon-btn", "aria-label": t("console.cardView"), onClick: () => setViewMode("cards") }, h(ConsoleIcon, { name: "grid", size: 14 })),
            h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: loading, onClick: () => void loadList(page, search, groupId) }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh"))
          )
        }),
        h(ErrorBanner, { message: error, onRetry: () => void loadList(page, search, groupId), retryLabel: t("console.retry") }),
        loading ? h("div", { style: { display: "flex", flexDirection: "column", gap: "8px" } }, h("div", { className: "tiana-c-skeleton" }), h("div", { className: "tiana-c-skeleton" }), h("div", { className: "tiana-c-skeleton" })) : items.length === 0 ? h(
          "div",
          { className: "tiana-empty" },
          h("div", { className: "tiana-empty-title" }, search || groupId ? "没有匹配的后端服务" : t("fn.emptyTitle")),
          h("div", { className: "tiana-empty-hint" }, search || groupId ? "请调整搜索词或分组筛选。" : t("fn.emptyHint")),
          search || groupId ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginTop: "12px" }, onClick: () => {
            setSearchInput("");
            setSearch("");
            setGroupId("");
            setPage(1);
            void loadList(1, "", "");
          } }, t("console.clearFilter")) : null
        ) : viewMode === "table" ? h(
          ScrollTableWrap,
          null,
          h(
            "table",
            { className: "tiana-c-table" },
            h("thead", null, h("tr", null, h("th", null, t("console.nameLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.groupLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.statusLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.storageLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.computeLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.updatedAtLabel")))),
            h(
              "tbody",
              null,
              ...items.map((item) => {
                const u = usageMap[item.id];
                return h(
                  "tr",
                  { key: item.id },
                  h(
                    "td",
                    null,
                    h("button", { type: "button", className: "tiana-c-link-btn tiana-c-name-ellipsis", title: item.display_name, onClick: () => {
                      setSelectedId(item.id);
                      setTab("overview");
                      void loadDetail(item.id);
                    } }, item.display_name),
                    h("div", { className: "tiana-c-subline", title: `${item.id}${item.notes ? ` · ${item.notes}` : ""}` }, `${item.id}${item.notes ? ` · ${item.notes}` : ""}`)
                  ),
                  h("td", { className: "tiana-c-nowrap" }, item.group_name || t("console.ungrouped")),
                  h("td", { className: "tiana-c-nowrap" }, h(StatusBadge, instanceStateMeta(item, t))),
                  h("td", { className: "tiana-tabular tiana-c-nowrap" }, formatBytes(u?.storage_used)),
                  h("td", { className: "tiana-tabular tiana-c-nowrap" }, formatCompute(u?.compute_used)),
                  h("td", { className: "tiana-tabular tiana-c-nowrap", title: `${t("console.createdAtLabel")}：${formatFullTime(item.created_at)}
${t("console.updatedAtLabel")}：${formatFullTime(item.updated_at)}` }, formatRelativeTime(item.updated_at))
                );
              })
            )
          )
        ) : h(
          "div",
          { className: "tiana-c-grid" },
          ...items.map(
            (item) => h(
              "div",
              { key: item.id, className: "tiana-c-card" },
              h("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", alignItems: "center" } }, h("button", { type: "button", className: "tiana-c-link-btn tiana-c-name-ellipsis", title: item.display_name, onClick: () => {
                setSelectedId(item.id);
                setTab("overview");
                void loadDetail(item.id);
              } }, item.display_name), h(StatusBadge, instanceStateMeta(item, t))),
              h("div", { className: "tiana-c-subline" }, item.notes || t("console.noNotes")),
              h("div", { className: "tiana-tabular", style: { fontSize: "11px", color: "var(--dsw-alias-label-secondary)", marginTop: "auto" } }, `${item.group_name || t("console.ungrouped")} · ${formatRelativeTime(item.updated_at)}`)
            )
          )
        ),
        h(PaginationBar, {
          page,
          totalPages,
          busy: loading,
          onPrev: () => {
            const p = Math.max(1, page - 1);
            setPage(p);
            void loadList(p, search, groupId);
          },
          onNext: () => {
            const p = page + 1;
            setPage(p);
            void loadList(p, search, groupId);
          },
          t
        }),
        h(
          ModalDialog,
          {
            open: createOpen,
            title: t("fn.create"),
            closeDisabled: createBusy,
            onClose: () => setCreateOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: createBusy, onClick: () => setCreateOpen(false) }, t("console.cancel")),
              h("button", { type: "submit", form: "tiana-create-fn-form", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: createBusy || !createName.trim() }, createBusy ? t("console.creating") : t("console.create"))
            )
          },
          h(
            "form",
            { id: "tiana-create-fn-form", onSubmit: handleCreate, style: { display: "flex", flexDirection: "column", gap: "12px" } },
            h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: createName, onChange: (e) => setCreateName(e.target.value), required: true })),
            h("div", { className: "tiana-c-field" }, h("label", null, t("console.notesLabel")), h("textarea", { className: "tiana-c-textarea", rows: 2, value: createNotes, onChange: (e) => setCreateNotes(e.target.value) })),
            createError ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, createError) : null
          )
        )
      );
    };
  }

  // src/client/views/databases.js
  function createDatabasesView(React, ui) {
    const {
      h,
      ConsoleIcon,
      apiCall,
      formatBytes,
      formatCompute,
      formatFullTime,
      formatRelativeTime,
      instanceStateMeta,
      isWriteSql,
      ModalDialog,
      ConfirmDialog,
      DangerInstanceDeleteDialog,
      PageHeader,
      StatusBadge,
      CopyChip,
      ErrorBanner,
      PaginationBar,
      TabBar,
      ScrollTableWrap,
      TokenPanel,
      InstanceMetricsSection
    } = ui;
    return function DatabasesView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
      const [viewMode, setViewMode] = React.useState("table");
      const [searchInput, setSearchInput] = React.useState("");
      const [search, setSearch] = React.useState("");
      const [groupId, setGroupId] = React.useState("");
      const [stateFilter, setStateFilter] = React.useState("");
      const [groups, setGroups] = React.useState([]);
      const [page, setPage] = React.useState(1);
      const [totalPages, setTotalPages] = React.useState(1);
      const [items, setItems] = React.useState([]);
      const [usageMap, setUsageMap] = React.useState({});
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const [createOpen, setCreateOpen] = React.useState(false);
      const [createName, setCreateName] = React.useState("");
      const [createNotes, setCreateNotes] = React.useState("");
      const [createBusy, setCreateBusy] = React.useState(false);
      const [createError, setCreateError] = React.useState("");
      const [selectedId, setSelectedId] = React.useState("");
      const [detail, setDetail] = React.useState(null);
      const [detailLoading, setDetailLoading] = React.useState(false);
      const [detailError, setDetailError] = React.useState("");
      const [tab, setTab] = React.useState("overview");
      const [branches, setBranches] = React.useState([]);
      const [branchId, setBranchId] = React.useState("");
      const [newBranchOpen, setNewBranchOpen] = React.useState(false);
      const [newBranchName, setNewBranchName] = React.useState("");
      const [branchBusy, setBranchBusy] = React.useState(false);
      const [branchError, setBranchError] = React.useState("");
      const [deleteBranchTarget, setDeleteBranchTarget] = React.useState(null);
      const [editOpen, setEditOpen] = React.useState(false);
      const [editName, setEditName] = React.useState("");
      const [editNotes, setEditNotes] = React.useState("");
      const [toggleTarget, setToggleTarget] = React.useState(null);
      const [deleteOpen, setDeleteOpen] = React.useState(false);
      const [deleteError, setDeleteError] = React.useState("");
      const [actionBusy, setActionBusy] = React.useState(false);
      const [tables, setTables] = React.useState([]);
      const [tablesCollapsed, setTablesCollapsed] = React.useState(false);
      const [sqlText, setSqlText] = React.useState("SELECT sqlite_version() AS version;");
      const [sqlStatus, setSqlStatus] = React.useState("idle");
      const [sqlResult, setSqlResult] = React.useState(null);
      const [sqlMessage, setSqlMessage] = React.useState("");
      const [writeConfirmSql, setWriteConfirmSql] = React.useState("");
      const sqlAbortRef = React.useRef(null);
      const sqlWasWriteRef = React.useRef(false);
      const loadList = React.useCallback(async (p = page, q = search, g = groupId, st = stateFilter, signal) => {
        setLoading(true);
        setError("");
        try {
          const qs = new URLSearchParams({ product_family: "classic", page: String(p), page_size: "20" });
          if (q) qs.set("search", q);
          if (g) qs.set("group_id", g);
          if (st) qs.set("state", st);
          const [data, grp] = await Promise.all([
            apiCall(`/api/tiana/instances?${qs}`, { signal }),
            apiCall("/api/tiana/groups?page=1&page_size=50", { signal }).catch(() => ({ items: [] }))
          ]);
          if (signal?.aborted) return;
          const list = Array.isArray(data?.items) ? data.items : [];
          setItems(list);
          setTotalPages(Math.max(1, Number(data?.total_pages || 1)));
          setGroups(Array.isArray(grp?.items) ? grp.items : []);
          if (list.length > 0) {
            const uqs = new URLSearchParams();
            for (const it of list) uqs.append("instance_id", it.id);
            apiCall(`/api/tiana/usage?${uqs}`, { signal }).then((u) => {
              if (signal?.aborted) return;
              const map = {};
              for (const row of u?.instances ?? []) map[row.instance_id] = row;
              setUsageMap(map);
            }).catch(() => void 0);
          }
        } catch (e) {
          if (!signal?.aborted) setError(e.message || "加载失败，请重试。");
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, [page, search, groupId, stateFilter]);
      const loadDetail = React.useCallback(async (id, signal) => {
        setDetailLoading(true);
        setDetailError("");
        try {
          const [d, b] = await Promise.all([
            apiCall(`/api/tiana/instances/detail?id=${encodeURIComponent(id)}`, { signal }),
            apiCall(`/api/tiana/branches?id=${encodeURIComponent(id)}`, { signal }).catch(() => ({ items: [] }))
          ]);
          if (signal?.aborted) return;
          setDetail(d);
          const list = Array.isArray(b?.items) ? b.items : [];
          setBranches(list);
          const root = list.find((x) => x.root) || list[0];
          if (root) setBranchId((cur) => list.some((x) => x.branch_id === cur) ? cur : root.branch_id);
        } catch (e) {
          if (!signal?.aborted) setDetailError(e.status === 404 ? t("db.notFound") : e.message);
        } finally {
          if (!signal?.aborted) setDetailLoading(false);
        }
      }, [t]);
      React.useEffect(() => {
        const ac = new AbortController();
        sqlAbortRef.current?.abort();
        setSelectedId("");
        setDetail(null);
        setBranches([]);
        setBranchId("");
        setTab("overview");
        setSqlResult(null);
        setSqlStatus("idle");
        setPage(1);
        setSearch("");
        setSearchInput("");
        setGroupId("");
        setStateFilter("");
        void loadList(1, "", "", "", ac.signal);
        return () => {
          ac.abort();
          sqlAbortRef.current?.abort();
        };
      }, [spaceGeneration]);
      const currentBranch = branches.find((b) => b.branch_id === branchId) || branches.find((b) => b.root) || null;
      const activeEndpointId = currentBranch?.endpoint_id || detail?.instance?.endpoint_id || "";
      React.useEffect(() => {
        if (!selectedId || tab !== "query" || !activeEndpointId || detail?.instance?.enabled === false) return;
        const ac = new AbortController();
        apiCall("/api/tiana/databases/query", {
          method: "POST",
          body: { id: selectedId, endpoint_id: activeEndpointId, sql: "SELECT name FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name;" },
          signal: ac.signal
        }).then((res) => {
          if (!ac.signal.aborted) setTables((res?.rows ?? []).map((r) => String(r[0])));
        }).catch(() => void 0);
        return () => ac.abort();
      }, [selectedId, tab, activeEndpointId, detail?.instance?.enabled]);
      async function executeSql(statement, confirmedWrite = false) {
        const trimmed = String(statement ?? "").trim();
        if (!trimmed || !activeEndpointId) return;
        const write = isWriteSql(trimmed);
        if (write && !confirmedWrite) {
          setWriteConfirmSql(trimmed);
          return;
        }
        sqlAbortRef.current?.abort();
        const ac = new AbortController();
        sqlAbortRef.current = ac;
        sqlWasWriteRef.current = write;
        setSqlStatus("running");
        setSqlMessage("");
        try {
          const res = await apiCall("/api/tiana/databases/query", {
            method: "POST",
            body: { id: selectedId, endpoint_id: activeEndpointId, sql: trimmed },
            signal: ac.signal
          });
          if (ac.signal.aborted) return;
          setSqlResult(res);
          setSqlStatus("success");
        } catch (err) {
          if (ac.signal.aborted) {
            if (write) {
              setSqlStatus("unknown");
              setSqlMessage(t("db.sql.unknownWrite"));
            } else {
              setSqlStatus("cancelled");
              setSqlMessage(t("db.sql.cancelledRead"));
            }
            return;
          }
          if (write && (err.status === 504 || err.status === 503 || err.code === "RESULT_UNKNOWN")) {
            setSqlStatus("unknown");
            setSqlMessage(t("db.sql.unknownWrite"));
          } else {
            setSqlStatus("error");
            setSqlMessage(err.message || "SQL 执行失败，请检查语句后重试。");
          }
        }
      }
      function cancelRunningSql() {
        sqlAbortRef.current?.abort();
        if (sqlWasWriteRef.current) {
          setSqlStatus("unknown");
          setSqlMessage(t("db.sql.unknownWrite"));
        } else {
          setSqlStatus("cancelled");
          setSqlMessage(t("db.sql.cancelledRead"));
        }
      }
      async function handleCreate(e) {
        e.preventDefault();
        if (!createName.trim() || createBusy) return;
        setCreateBusy(true);
        setCreateError("");
        try {
          const res = await apiCall("/api/tiana/instances/create", {
            method: "POST",
            body: { display_name: createName.trim(), notes: createNotes.trim(), engine: "sqlite", product_family: "classic" }
          });
          setCreateOpen(false);
          setCreateName("");
          setCreateNotes("");
          onNotice?.("已提交数据库创建任务。");
          if (res?.instance_id) {
            setSelectedId(res.instance_id);
            setTab("overview");
            void loadDetail(res.instance_id);
          } else {
            void loadList(1, search, groupId, stateFilter);
          }
        } catch (err) {
          setCreateError(err.message);
        } finally {
          setCreateBusy(false);
        }
      }
      if (selectedId) {
        const inst = detail?.instance;
        return h(
          "div",
          { className: "tiana-console-wrap" },
          h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginBottom: "12px" }, onClick: () => {
            sqlAbortRef.current?.abort();
            setSelectedId("");
            setDetail(null);
          } }, h(ConsoleIcon, { name: "arrowLeft", size: 14 }), t("db.title")),
          detailLoading ? h("div", { className: "tiana-c-skeleton", style: { height: "160px" } }) : detailError || !inst ? h(ErrorBanner, { message: detailError || t("db.notFound"), onRetry: () => void loadDetail(selectedId), retryLabel: t("console.retry") }) : h(
            React.Fragment,
            null,
            h(
              "div",
              { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" } },
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", minWidth: 0 } },
                h("h1", { className: "tiana-c-title", style: { fontSize: "20px" } }, inst.display_name),
                branches.length > 0 ? h(
                  "select",
                  {
                    className: "tiana-c-select",
                    "aria-label": t("db.branch.select"),
                    value: branchId,
                    onChange: (e) => {
                      sqlAbortRef.current?.abort();
                      setSqlResult(null);
                      setSqlStatus("idle");
                      setBranchId(e.target.value);
                    }
                  },
                  ...branches.map((b) => h("option", { key: b.branch_id, value: b.branch_id }, `${b.name}${b.root ? ` (${t("db.branch.root")})` : ""}`))
                ) : null,
                h(StatusBadge, instanceStateMeta(inst, t))
              ),
              h(
                "div",
                { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
                inst.product_state === "ACTIVE" ? h("button", { type: "button", className: "tiana-btn tiana-btn-warn tiana-btn-small", disabled: inst.deletion_pending || !inst.enabled && inst.access?.admin_blocked, onClick: () => setToggleTarget(!inst.enabled) }, inst.enabled ? t("console.disable") : t("console.enable")) : null,
                h("button", { type: "button", className: "tiana-btn tiana-btn-danger tiana-btn-small", disabled: inst.deletion_pending, onClick: () => {
                  setDeleteError("");
                  setDeleteOpen(true);
                } }, t("db.deleteBtn"))
              )
            ),
            h("div", { style: { display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" } }, h("code", { className: "tiana-c-mono", style: { color: "var(--dsw-alias-label-secondary)" } }, inst.id), h(CopyChip, { value: inst.id, t })),
            h(TabBar, {
              ariaLabel: t("db.title"),
              activeId: tab,
              onSelect: setTab,
              tabs: [
                { id: "overview", label: t("db.tab.overview") },
                { id: "branches", label: t("db.tab.branches") },
                { id: "query", label: t("db.tab.query") },
                { id: "metrics", label: t("db.tab.metrics") },
                { id: "connection", label: t("db.tab.connection") }
              ]
            }),
            tab === "overview" ? h(
              "div",
              { className: "tiana-c-panel" },
              h(
                "div",
                { className: "tiana-c-panel-head" },
                h("h3", { className: "tiana-c-panel-title" }, t("console.basicInfo")),
                h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                  setEditName(inst.display_name || "");
                  setEditNotes(inst.notes || "");
                  setEditOpen(true);
                } }, t("console.edit"))
              ),
              h(
                "div",
                { className: "tiana-c-kv" },
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.nameLabel")), h("span", { className: "tiana-c-kv-val" }, inst.display_name)),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.engineLabel")), h("span", { className: "tiana-c-kv-val" }, "SQLite")),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.notesLabel")), h("span", { className: "tiana-c-kv-val" }, inst.notes || t("console.noNotes"))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.currentBranch")), h("span", { className: "tiana-c-kv-val" }, currentBranch ? `${currentBranch.name}${currentBranch.root ? ` · ${t("db.branch.root")}` : ""}` : "—")),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.createdAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(inst.created_at))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.updatedAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(inst.updated_at)))
              )
            ) : tab === "branches" ? h(
              "div",
              { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "12px" } },
              h(
                "div",
                { className: "tiana-c-panel-head", style: { marginBottom: 0 } },
                h("h3", { className: "tiana-c-panel-title" }, t("db.tab.branches")),
                h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: !currentBranch, onClick: () => {
                  setNewBranchName("");
                  setBranchError("");
                  setNewBranchOpen(true);
                } }, h(ConsoleIcon, { name: "plus", size: 14 }), t("db.branch.createChild"))
              ),
              h(ErrorBanner, { message: branchError }),
              h(
                ScrollTableWrap,
                null,
                h(
                  "table",
                  { className: "tiana-c-table" },
                  h("thead", null, h("tr", null, h("th", null, t("console.branchName")), h("th", null, t("console.statusLabel")), h("th", null, t("console.autoDelete")), h("th", { style: { textAlign: "right" } }, t("console.actionsCol")))),
                  h(
                    "tbody",
                    null,
                    ...branches.map(
                      (b) => h(
                        "tr",
                        { key: b.branch_id },
                        h("td", null, h("strong", null, b.name), b.root ? h("span", { className: "tiana-c-space-pill", style: { marginLeft: "6px" } }, t("db.branch.root")) : null, b.protected ? h("span", { className: "tiana-c-space-pill", style: { marginLeft: "6px" } }, t("db.branch.protected")) : null),
                        h("td", null, b.lifecycle_state || "AVAILABLE"),
                        h("td", { className: "tiana-tabular" }, b.expires_at ? formatFullTime(b.expires_at) : t("console.noAutoDelete")),
                        h(
                          "td",
                          { style: { textAlign: "right", whiteSpace: "nowrap" } },
                          !b.root && !b.protected ? h("button", { type: "button", className: "tiana-icon-btn is-danger", "aria-label": `删除分支 ${b.name}`, onClick: () => setDeleteBranchTarget(b) }, h(ConsoleIcon, { name: "trash", size: 14 })) : null
                        )
                      )
                    )
                  )
                )
              )
            ) : tab === "query" ? inst.enabled === false ? h("div", { className: "tiana-c-alert is-warn" }, "数据库已停用，请先启用后再执行查询。") : h(
              "div",
              { className: `tiana-sql-layout${tablesCollapsed ? " is-tables-collapsed" : ""}` },
              // Sidebar tables (wide container >= 820px)
              !tablesCollapsed ? h(
                "aside",
                { className: "tiana-c-panel tiana-sql-sidebar", style: { padding: "12px" } },
                h(
                  "div",
                  { className: "tiana-c-panel-head", style: { marginBottom: "8px" } },
                  h("strong", { style: { fontSize: "12px" } }, t("db.sql.tables")),
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setTablesCollapsed(true) }, t("console.collapse"))
                ),
                tables.length === 0 ? h("p", { style: { margin: 0, fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, t("db.sql.noTables")) : h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: "4px" } },
                  ...tables.map(
                    (tbl) => h("button", { key: tbl, type: "button", className: "tiana-c-link-btn tiana-c-mono", title: tbl, style: { fontSize: "12px", padding: "4px 6px", borderRadius: "6px", width: "100%", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, onClick: () => setSqlText(`SELECT * FROM "${tbl.replace(/"/g, '""')}" LIMIT 100;`) }, tbl)
                  )
                )
              ) : null,
              // Right SQL editor + results
              h(
                "div",
                { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "10px", minWidth: 0 } },
                // Mobile/narrow table dropdown (< 820px) or expand button
                h(
                  "div",
                  { className: "tiana-sql-mobile-tables" },
                  h(
                    "select",
                    {
                      className: "tiana-c-select",
                      "aria-label": t("db.sql.tables"),
                      value: "",
                      onChange: (e) => {
                        if (e.target.value) setSqlText(`SELECT * FROM "${e.target.value.replace(/"/g, '""')}" LIMIT 100;`);
                      }
                    },
                    h("option", { value: "" }, `${t("db.sql.tables")}（${tables.length}）`),
                    ...tables.map((tbl) => h("option", { key: tbl, value: tbl }, tbl))
                  )
                ),
                h(
                  "div",
                  { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                  h(
                    "div",
                    { style: { display: "flex", gap: "8px", alignItems: "center" } },
                    tablesCollapsed ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setTablesCollapsed(false) }, t("console.expandTables")) : null,
                    h("span", { style: { fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, currentBranch ? `分支：${currentBranch.name}` : "")
                  ),
                  h(
                    "div",
                    { style: { display: "flex", gap: "8px" } },
                    sqlStatus === "running" ? h("button", { type: "button", className: "tiana-btn tiana-btn-warn tiana-btn-small", onClick: cancelRunningSql }, t("db.sql.cancel")) : null,
                    h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: sqlStatus === "running" || !sqlText.trim(), onClick: () => void executeSql(sqlText, false) }, sqlStatus === "running" ? "执行中…" : t("db.sql.run"))
                  )
                ),
                h("textarea", {
                  className: "tiana-sql-editor",
                  "aria-label": "SQL 编辑器",
                  value: sqlText,
                  placeholder: t("db.sql.placeholder"),
                  onChange: (e) => setSqlText(e.target.value),
                  onKeyDown: (e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && sqlStatus !== "running") {
                      e.preventDefault();
                      void executeSql(sqlText, false);
                    }
                  }
                }),
                sqlStatus === "unknown" ? h("div", { role: "alert", className: "tiana-c-alert is-warn" }, sqlMessage) : sqlStatus === "error" ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, sqlMessage) : sqlStatus === "cancelled" ? h("div", { role: "status", className: "tiana-c-alert" }, sqlMessage) : null,
                sqlResult ? h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: "6px" } },
                  h("div", { className: "tiana-tabular", style: { fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, `耗时 ${sqlResult.durationMs} ms · 返回 ${sqlResult.rows.length} 行 · 影响 ${sqlResult.rowsAffected} 行`),
                  sqlResult.columns.length === 0 ? h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("db.sql.emptyResult")) : h(
                    ScrollTableWrap,
                    { className: "tiana-scroll-box" },
                    h(
                      "table",
                      { className: "tiana-c-table tiana-c-mono" },
                      h("thead", null, h("tr", null, ...sqlResult.columns.map((col, idx) => h("th", { key: idx }, col)))),
                      h(
                        "tbody",
                        null,
                        ...sqlResult.rows.slice(0, 500).map(
                          (row, rIdx) => h(
                            "tr",
                            { key: rIdx },
                            ...row.map(
                              (cell, cIdx) => h("td", { key: cIdx }, cell === null ? h("em", { style: { opacity: 0.6 } }, "NULL") : typeof cell === "object" && cell?.__blob ? `[BLOB ${cell.bytes} B]` : String(cell))
                            )
                          )
                        )
                      )
                    )
                  )
                ) : null
              )
            ) : tab === "metrics" ? h(InstanceMetricsSection, { instanceId: inst.id, branch: currentBranch?.name || "main", spaceGeneration, t }) : h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "14px" } },
              h(
                "div",
                { className: "tiana-c-panel" },
                h("h3", { className: "tiana-c-panel-title", style: { marginBottom: "10px" } }, t("console.connectDb")),
                h(
                  "div",
                  { className: "tiana-c-kv" },
                  h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("db.conn.branchAddress")), h("span", { className: "tiana-c-kv-val", style: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" } }, h("code", { className: "tiana-c-mono" }, activeEndpointId ? `${activeEndpointId}.db.service.tianacloud.com` : t("console.readyAfterAssign")), activeEndpointId ? h(CopyChip, { value: `${activeEndpointId}.db.service.tianacloud.com`, t }) : null)),
                  h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.cliConnect")), h("span", { className: "tiana-c-kv-val", style: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" } }, h("code", { className: "tiana-c-mono" }, `tiana sqlite shell ${inst.id}`), h(CopyChip, { value: `tiana sqlite shell ${inst.id}`, t })))
                )
              ),
              h(TokenPanel, { instanceId: inst.id, title: t("console.instanceTokens"), spaceGeneration, t }),
              activeEndpointId ? h(TokenPanel, { instanceId: inst.id, endpointId: activeEndpointId, title: `${t("console.branchTokens")}（${currentBranch?.name || "main"}）`, spaceGeneration, t }) : null
            ),
            // Write SQL Confirm Dialog
            h(ConfirmDialog, {
              open: Boolean(writeConfirmSql),
              title: t("db.sql.writeTitle"),
              body: t("db.sql.writeBody"),
              confirmLabel: t("db.sql.writeConfirm"),
              cancelLabel: t("console.cancel"),
              danger: true,
              onConfirm: () => {
                const stmt = writeConfirmSql;
                setWriteConfirmSql("");
                void executeSql(stmt, true);
              },
              onCancel: () => setWriteConfirmSql("")
            }, h("pre", { className: "tiana-c-mono", style: { margin: 0, padding: "8px", borderRadius: "6px", background: "var(--dsw-alias-bg-base)", border: "1px solid var(--dsw-alias-border-l1)", maxHeight: "140px", overflow: "auto", whiteSpace: "pre-wrap" } }, writeConfirmSql)),
            // New Branch Modal
            h(
              ModalDialog,
              {
                open: newBranchOpen,
                title: t("db.branch.createChild"),
                closeDisabled: branchBusy,
                onClose: () => setNewBranchOpen(false),
                footer: h(
                  React.Fragment,
                  null,
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setNewBranchOpen(false) }, t("console.cancel")),
                  h("button", {
                    type: "button",
                    className: "tiana-btn tiana-btn-primary tiana-btn-small",
                    disabled: branchBusy || !newBranchName.trim(),
                    onClick: () => {
                      setBranchBusy(true);
                      setBranchError("");
                      apiCall("/api/tiana/branches/command", { method: "POST", body: { id: inst.id, branch_id: currentBranch.branch_id, action: "children", name: newBranchName.trim(), ttl_seconds: null } }).then(() => {
                        setNewBranchOpen(false);
                        onNotice?.("已提交创建子分支任务。");
                        void loadDetail(inst.id);
                      }).catch((e) => setBranchError(e.message)).finally(() => setBranchBusy(false));
                    }
                  }, t("console.create"))
                )
              },
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.newBranchName")), h("input", { className: "tiana-c-input", value: newBranchName, onChange: (e) => setNewBranchName(e.target.value) }))
            ),
            h(ConfirmDialog, {
              open: Boolean(deleteBranchTarget),
              title: t("db.branch.delete"),
              body: `删除分支「${deleteBranchTarget?.name || ""}」后数据无法恢复。`,
              confirmLabel: t("db.branch.delete"),
              cancelLabel: t("console.cancel"),
              danger: true,
              busy: branchBusy,
              onConfirm: () => {
                setBranchBusy(true);
                apiCall("/api/tiana/branches/command", { method: "POST", body: { id: inst.id, branch_id: deleteBranchTarget.branch_id, action: "delete" } }).then(() => {
                  setDeleteBranchTarget(null);
                  onNotice?.("已提交删除分支任务。");
                  void loadDetail(inst.id);
                }).catch((e) => setBranchError(e.message)).finally(() => setBranchBusy(false));
              },
              onCancel: () => setDeleteBranchTarget(null)
            }),
            h(
              ModalDialog,
              {
                open: editOpen,
                title: t("console.edit"),
                closeDisabled: actionBusy,
                onClose: () => setEditOpen(false),
                footer: h(
                  React.Fragment,
                  null,
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setEditOpen(false) }, t("console.cancel")),
                  h("button", {
                    type: "button",
                    className: "tiana-btn tiana-btn-primary tiana-btn-small",
                    disabled: actionBusy || !editName.trim(),
                    onClick: () => {
                      setActionBusy(true);
                      apiCall("/api/tiana/instances/edit", { method: "POST", body: { id: inst.id, revision: detail.revision, display_name: editName.trim(), notes: editNotes.trim() } }).then((next) => {
                        setDetail(next);
                        setEditOpen(false);
                        onNotice?.("信息已更新。");
                      }).catch((e) => onNotice?.(e.message)).finally(() => setActionBusy(false));
                    }
                  }, t("console.save"))
                )
              },
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: editName, onChange: (e) => setEditName(e.target.value) })),
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.notesLabel")), h("textarea", { className: "tiana-c-textarea", rows: 3, value: editNotes, onChange: (e) => setEditNotes(e.target.value) }))
            ),
            h(ConfirmDialog, {
              open: toggleTarget !== null,
              title: toggleTarget ? t("console.enableDb") : t("console.disableDb"),
              body: toggleTarget ? "启用后数据库将恢复访问。" : "停用后所有分支将暂停接受查询，重新启用后恢复。",
              confirmLabel: toggleTarget ? t("console.enableDb") : t("console.disableDb"),
              cancelLabel: t("console.cancel"),
              danger: !toggleTarget,
              busy: actionBusy,
              onConfirm: () => {
                setActionBusy(true);
                apiCall("/api/tiana/instances/enabled", { method: "POST", body: { id: inst.id, enabled: toggleTarget } }).then(() => {
                  setToggleTarget(null);
                  void loadDetail(inst.id);
                }).catch((e) => onNotice?.(e.message)).finally(() => setActionBusy(false));
              },
              onCancel: () => setToggleTarget(null)
            }),
            h(DangerInstanceDeleteDialog, {
              open: deleteOpen,
              title: t("db.deleteTitle"),
              body: t("db.deleteBody"),
              targetName: inst.display_name,
              confirmLabel: t("db.deleteBtn"),
              busy: actionBusy,
              error: deleteError,
              t,
              onConfirm: () => {
                setActionBusy(true);
                setDeleteError("");
                apiCall("/api/tiana/instances/delete", { method: "POST", body: { id: inst.id } }).then(() => {
                  setDeleteOpen(false);
                  onNotice?.("已提交删除数据库任务。");
                  setSelectedId("");
                  void loadList(1, search, groupId, stateFilter);
                }).catch((e) => setDeleteError(e.message)).finally(() => setActionBusy(false));
              },
              onCancel: () => setDeleteOpen(false)
            })
          )
        );
      }
      return h(
        "div",
        { className: "tiana-console-wrap" },
        h(PageHeader, {
          title: t("db.title"),
          subtitle: t("db.subtitle"),
          spaceName,
          showSpacePill,
          primaryAction: h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
            setCreateError("");
            setCreateOpen(true);
          } }, h(ConsoleIcon, { name: "plus", size: 14 }), t("db.create")),
          toolbar: h(
            React.Fragment,
            null,
            h("form", { onSubmit: (e) => {
              e.preventDefault();
              setSearch(searchInput.trim());
              setPage(1);
              void loadList(1, searchInput.trim(), groupId, stateFilter);
            } }, h("input", { className: "tiana-c-input", style: { width: "210px" }, placeholder: t("console.search"), "aria-label": t("console.search"), value: searchInput, onChange: (e) => setSearchInput(e.target.value) })),
            h(
              "select",
              { className: "tiana-c-select", "aria-label": t("console.groupLabel"), value: groupId, onChange: (e) => {
                setGroupId(e.target.value);
                setPage(1);
                void loadList(1, search, e.target.value, stateFilter);
              } },
              h("option", { value: "" }, t("console.allGroups")),
              h("option", { value: "_" }, t("console.ungrouped")),
              ...groups.map((g) => h("option", { key: g.id, value: g.id }, g.name))
            ),
            h(
              "select",
              { className: "tiana-c-select", "aria-label": t("console.statusLabel"), value: stateFilter, onChange: (e) => {
                setStateFilter(e.target.value);
                setPage(1);
                void loadList(1, search, groupId, e.target.value);
              } },
              h("option", { value: "" }, t("console.allStates")),
              h("option", { value: "ACTIVE" }, t("console.createdState")),
              h("option", { value: "PENDING" }, t("state.pending")),
              h("option", { value: "FAILED" }, t("state.failed")),
              h("option", { value: "UNKNOWN" }, t("state.unknown"))
            ),
            h("button", { type: "button", className: "tiana-icon-btn", "aria-label": t("console.tableView"), onClick: () => setViewMode("table") }, h(ConsoleIcon, { name: "list", size: 14 })),
            h("button", { type: "button", className: "tiana-icon-btn", "aria-label": t("console.cardView"), onClick: () => setViewMode("cards") }, h(ConsoleIcon, { name: "grid", size: 14 })),
            h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: loading, onClick: () => void loadList(page, search, groupId, stateFilter) }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh"))
          )
        }),
        h(ErrorBanner, { message: error, onRetry: () => void loadList(page, search, groupId, stateFilter), retryLabel: t("console.retry") }),
        loading ? h("div", { style: { display: "flex", flexDirection: "column", gap: "8px" } }, h("div", { className: "tiana-c-skeleton" }), h("div", { className: "tiana-c-skeleton" })) : items.length === 0 ? h(
          "div",
          { className: "tiana-empty" },
          h("div", { className: "tiana-empty-title" }, search || groupId || stateFilter ? "没有匹配的数据库" : t("db.emptyTitle")),
          h("div", { className: "tiana-empty-hint" }, search || groupId || stateFilter ? "请调整筛选条件重试。" : t("db.emptyHint")),
          search || groupId || stateFilter ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginTop: "12px" }, onClick: () => {
            setSearchInput("");
            setSearch("");
            setGroupId("");
            setStateFilter("");
            setPage(1);
            void loadList(1, "", "", "");
          } }, t("console.clearFilter")) : null
        ) : viewMode === "table" ? h(
          ScrollTableWrap,
          null,
          h(
            "table",
            { className: "tiana-c-table" },
            h("thead", null, h("tr", null, h("th", null, t("console.nameLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.groupLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.statusLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.storageLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.computeLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.createdAtLabel")))),
            h(
              "tbody",
              null,
              ...items.map((item) => {
                const u = usageMap[item.id];
                return h(
                  "tr",
                  { key: item.id },
                  h(
                    "td",
                    null,
                    h("button", { type: "button", className: "tiana-c-link-btn tiana-c-name-ellipsis", title: item.display_name, onClick: () => {
                      setSelectedId(item.id);
                      setTab("overview");
                      void loadDetail(item.id);
                    } }, item.display_name),
                    h("div", { className: "tiana-c-subline" }, `SQLite${item.notes ? ` · ${item.notes}` : ""}`)
                  ),
                  h("td", { className: "tiana-c-nowrap" }, item.group_name || t("console.ungrouped")),
                  h("td", { className: "tiana-c-nowrap" }, h(StatusBadge, instanceStateMeta(item, t))),
                  h("td", { className: "tiana-tabular tiana-c-nowrap" }, formatBytes(u?.storage_used)),
                  h("td", { className: "tiana-tabular tiana-c-nowrap" }, formatCompute(u?.compute_used)),
                  h("td", { className: "tiana-tabular tiana-c-nowrap", title: formatFullTime(item.created_at) }, formatRelativeTime(item.created_at))
                );
              })
            )
          )
        ) : h(
          "div",
          { className: "tiana-c-grid" },
          ...items.map(
            (item) => h(
              "div",
              { key: item.id, className: "tiana-c-card" },
              h("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", alignItems: "center" } }, h("button", { type: "button", className: "tiana-c-link-btn tiana-c-name-ellipsis", title: item.display_name, onClick: () => {
                setSelectedId(item.id);
                setTab("overview");
                void loadDetail(item.id);
              } }, item.display_name), h(StatusBadge, instanceStateMeta(item, t))),
              h("div", { className: "tiana-c-subline" }, `SQLite · ${item.notes || t("console.noNotes")}`),
              h("div", { className: "tiana-tabular", style: { fontSize: "11px", color: "var(--dsw-alias-label-secondary)", marginTop: "auto" } }, formatRelativeTime(item.created_at))
            )
          )
        ),
        h(PaginationBar, { page, totalPages, busy: loading, onPrev: () => {
          const p = Math.max(1, page - 1);
          setPage(p);
          void loadList(p, search, groupId, stateFilter);
        }, onNext: () => {
          const p = page + 1;
          setPage(p);
          void loadList(p, search, groupId, stateFilter);
        }, t }),
        h(
          ModalDialog,
          {
            open: createOpen,
            title: t("db.create"),
            closeDisabled: createBusy,
            onClose: () => setCreateOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: createBusy, onClick: () => setCreateOpen(false) }, t("console.cancel")),
              h("button", { type: "submit", form: "tiana-create-db-form", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: createBusy || !createName.trim() }, createBusy ? t("console.creating") : t("console.create"))
            )
          },
          h(
            "form",
            { id: "tiana-create-db-form", onSubmit: handleCreate, style: { display: "flex", flexDirection: "column", gap: "12px" } },
            h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: createName, onChange: (e) => setCreateName(e.target.value), required: true })),
            h("div", { className: "tiana-c-field" }, h("label", null, t("console.notesLabel")), h("textarea", { className: "tiana-c-textarea", rows: 2, value: createNotes, onChange: (e) => setCreateNotes(e.target.value) })),
            createError ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, createError) : null
          )
        )
      );
    };
  }

  // src/client/views/files.js
  function createFilesView(React, ui) {
    const {
      h,
      ConsoleIcon,
      apiCall,
      formatBytes,
      formatFullTime,
      ModalDialog,
      ConfirmDialog,
      PageHeader,
      ErrorBanner,
      ScrollTableWrap
    } = ui;
    const nameOf = (path) => path.replace(/\/$/, "").split("/").at(-1) || path;
    return function FilesView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
      const [path, setPath] = React.useState("");
      const [cursor, setCursor] = React.useState("");
      const [nextCursor, setNextCursor] = React.useState("");
      const [items, setItems] = React.useState([]);
      const [caps, setCaps] = React.useState(null);
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const [selected, setSelected] = React.useState([]);
      const [dragging, setDragging] = React.useState(false);
      const [folderOpen, setFolderOpen] = React.useState(false);
      const [folderName, setFolderName] = React.useState("");
      const [folderError, setFolderError] = React.useState("");
      const [folderBusy, setFolderBusy] = React.useState(false);
      const [deletePaths, setDeletePaths] = React.useState([]);
      const [deleteBusy, setDeleteBusy] = React.useState(false);
      const [previewItem, setPreviewItem] = React.useState(null);
      const [previewText, setPreviewText] = React.useState(null);
      const [previewError, setPreviewError] = React.useState("");
      const [transfers, setTransfers] = React.useState([]);
      const [uploadOpen, setUploadOpen] = React.useState(false);
      const fileInputRef = React.useRef(null);
      const transfersRef = React.useRef(transfers);
      transfersRef.current = transfers;
      const load = React.useCallback(async (dir = path, cur = cursor, signal) => {
        setLoading(true);
        setError("");
        setSelected([]);
        try {
          const qs = new URLSearchParams();
          if (dir) qs.set("path", dir);
          if (cur) qs.set("cursor", cur);
          const [listData, capData] = await Promise.all([
            apiCall(`/api/tiana/files/list?${qs}`, { signal }),
            apiCall("/api/tiana/files/capabilities", { signal })
          ]);
          if (signal?.aborted) return;
          setItems(Array.isArray(listData?.items) ? listData.items : []);
          setNextCursor(listData?.cursor || listData?.next_cursor || "");
          setCaps(capData);
        } catch (e) {
          if (!signal?.aborted) setError(e.message || "读取文件列表失败，请重试。");
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, [path, cursor]);
      React.useEffect(() => {
        const ac = new AbortController();
        for (const tr of transfersRef.current) tr.controller?.abort();
        setTransfers([]);
        setUploadOpen(false);
        setPreviewItem(null);
        setDeletePaths([]);
        setFolderOpen(false);
        setPath("");
        setCursor("");
        void load("", "", ac.signal);
        return () => {
          ac.abort();
          for (const tr of transfersRef.current) tr.controller?.abort();
        };
      }, [spaceGeneration]);
      function navigateDir(nextDir, nextCur = "") {
        setPath(nextDir);
        setCursor(nextCur);
        setPreviewItem(null);
        void load(nextDir, nextCur);
      }
      function addFiles(fileList) {
        const maxBytes = Number(caps?.max_upload_bytes || 0);
        const added = Array.from(fileList || []).map((file) => {
          const tooLarge = maxBytes > 0 && file.size > maxBytes;
          return {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            file,
            path: path + file.name,
            status: tooLarge ? "too_large" : "ready",
            error: tooLarge ? `文件大小 ${formatBytes(file.size)} 超过单次上传上限 ${formatBytes(maxBytes)}，无法上传。` : "",
            confirmReplace: false,
            uploadId: ""
          };
        });
        if (added.length === 0) return;
        setTransfers((prev) => [...prev, ...added]);
        setUploadOpen(true);
      }
      function patchTransfer(id, patch) {
        setTransfers((prev) => prev.map((tr) => tr.id === id ? { ...tr, ...patch } : tr));
      }
      async function runUpload(transfer, overwrite = false) {
        const ac = new AbortController();
        patchTransfer(transfer.id, { status: "uploading", error: "", confirmReplace: false, controller: ac });
        const fd = new FormData();
        fd.append("file", transfer.file);
        fd.append("path", transfer.path);
        fd.append("overwrite", overwrite ? "true" : "false");
        try {
          const data = await apiCall("/api/tiana/files/upload", { method: "POST", rawFormData: fd, signal: ac.signal });
          patchTransfer(transfer.id, { status: "done", uploadId: data?.uploadId || "", controller: void 0 });
          void load(path, cursor);
        } catch (err) {
          if (ac.signal.aborted) {
            patchTransfer(transfer.id, { status: "cancelled", error: "上传已取消。", controller: void 0 });
          } else if (err.code === "FILE_EXISTS") {
            patchTransfer(transfer.id, { status: "conflict", confirmReplace: true, error: "", controller: void 0 });
          } else {
            patchTransfer(transfer.id, { status: "error", uploadId: err.payload?.uploadId || "", error: err.message, controller: void 0 });
          }
        }
      }
      async function checkUpload(transfer) {
        if (!transfer.uploadId) return;
        try {
          const data = await apiCall("/api/tiana/files/upload-check", { method: "POST", body: { upload_id: transfer.uploadId } });
          if (data?.completed) {
            patchTransfer(transfer.id, { status: "done", error: "" });
            void load(path, cursor);
          } else {
            patchTransfer(transfer.id, { error: "尚未确认上传完成，请稍后再检查。" });
          }
        } catch (err) {
          patchTransfer(transfer.id, { error: err.message });
        }
      }
      async function createFolder(e) {
        e.preventDefault();
        if (!folderName.trim() || /[\\/]/.test(folderName) || folderName === "." || folderName === "..") {
          setFolderError("请输入有效的文件夹名称，不能包含路径分隔符。");
          return;
        }
        setFolderBusy(true);
        setFolderError("");
        try {
          await apiCall("/api/tiana/files/directories", { method: "POST", body: { path: `${path}${folderName.trim()}/` } });
          setFolderOpen(false);
          setFolderName("");
          void load(path, cursor);
        } catch (err) {
          setFolderError(err.message);
        } finally {
          setFolderBusy(false);
        }
      }
      async function handleDelete() {
        if (deletePaths.length === 0 || deleteBusy) return;
        setDeleteBusy(true);
        const failed = [];
        for (const target of deletePaths) {
          try {
            await apiCall("/api/tiana/files/delete", { method: "POST", body: { path: target } });
          } catch (err) {
            failed.push(target);
            setError(`${nameOf(target)}：${err.message}`);
          }
        }
        setDeleteBusy(false);
        setDeletePaths(failed);
        setSelected(failed);
        if (failed.length === 0) onNotice?.("删除完成。");
        void load(path, cursor);
      }
      function openPreview(item) {
        setPreviewItem(item);
        setPreviewText(null);
        setPreviewError("");
        const isText = /\.(?:txt|md|csv|json|log|ya?ml|toml)$/i.test(item.path) && Number(item.size) <= 256 * 1024;
        if (isText) {
          fetch(`/api/tiana/files/content?path=${encodeURIComponent(item.path)}`, { credentials: "same-origin" }).then((r) => r.ok ? r.text() : Promise.reject(new Error("无法读取文件内容"))).then(setPreviewText).catch((e) => setPreviewError(e.message));
        }
      }
      const limit = BigInt(caps?.storage_limit ?? "0");
      const used = BigInt(caps?.storage_bytes ?? "0");
      const reserved = BigInt(caps?.reserved_bytes ?? "0");
      const remaining = limit > used + reserved ? limit - used - reserved : 0n;
      const pct = limit > 0n ? Math.min(100, Number(used * 10000n / limit) / 100) : 0;
      const segments = path.split("/").filter(Boolean);
      const allSelected = items.length > 0 && items.every((it) => selected.includes(it.path));
      return h(
        "div",
        { className: "tiana-console-wrap" },
        h(PageHeader, {
          title: t("files.title"),
          subtitle: t("files.subtitle"),
          spaceName,
          showSpacePill,
          primaryAction: h(
            "button",
            { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => fileInputRef.current?.click() },
            h(ConsoleIcon, { name: "upload", size: 14 }),
            t("files.upload")
          )
        }),
        h("input", {
          ref: fileInputRef,
          type: "file",
          multiple: true,
          className: "tiana-visually-hidden",
          "aria-label": "选择上传文件",
          onChange: (e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }
        }),
        // Usage summary
        h(
          "section",
          { className: "tiana-c-grid-3", style: { marginBottom: "14px" }, "aria-label": t("files.used") },
          h("div", { className: "tiana-c-panel" }, h("div", { className: "tiana-c-kv-label" }, t("files.used")), h("div", { className: "tiana-tabular", style: { fontSize: "20px", fontWeight: 600, marginTop: "6px" } }, caps ? formatBytes(caps.file_bytes) : "—")),
          h(
            "div",
            { className: "tiana-c-panel" },
            h("div", { className: "tiana-c-kv-label" }, t("files.remaining")),
            h("div", { className: "tiana-tabular", style: { fontSize: "20px", fontWeight: 600, marginTop: "6px" } }, caps ? `${formatBytes(remaining.toString())} / ${formatBytes(caps.storage_limit)}` : "—"),
            reserved > 0n ? h("div", { className: "tiana-c-field-hint" }, `${t("files.reserved")} ${formatBytes(reserved.toString())}`) : null
          ),
          h(
            "div",
            { className: "tiana-c-panel" },
            h("div", { className: "tiana-tabular", style: { display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, h("span", null, t("files.sharedQuota")), h("span", null, `${pct.toFixed(1)}%`)),
            h("div", { className: "tiana-progress-track", style: { marginTop: "10px" } }, h("div", { className: "tiana-progress-fill", style: { width: `${pct}%` } }))
          )
        ),
        h(ErrorBanner, { message: error, onRetry: () => void load(path, cursor), retryLabel: t("console.retry") }),
        // File browser shell with drag-over-only highlight
        h(
          "section",
          {
            className: "tiana-c-panel tiana-files-drop-shell",
            style: { padding: 0, overflow: "hidden" },
            onDragEnter: (e) => {
              e.preventDefault();
              setDragging(true);
            },
            onDragOver: (e) => {
              e.preventDefault();
              setDragging(true);
            },
            onDragLeave: (e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
            },
            onDrop: (e) => {
              e.preventDefault();
              setDragging(false);
              if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
            }
          },
          dragging ? h("div", { className: "tiana-files-drop-overlay" }, t("files.dropHint")) : null,
          h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", padding: "12px 16px", borderBottom: "1px solid var(--dsw-alias-border-l1)" } },
            h(
              "nav",
              { "aria-label": "文件夹导航", style: { display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "13px" } },
              h("button", { type: "button", className: "tiana-c-link-btn", onClick: () => navigateDir("") }, t("files.root")),
              ...segments.map(
                (seg, idx) => h(
                  React.Fragment,
                  { key: idx },
                  h("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, "/"),
                  h("button", { type: "button", className: "tiana-c-link-btn", style: { maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, onClick: () => navigateDir(`${segments.slice(0, idx + 1).join("/")}/`) }, seg)
                )
              )
            ),
            h(
              "div",
              { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: loading, onClick: () => void load(path, cursor) }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh")),
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                setFolderName("");
                setFolderError("");
                setFolderOpen(true);
              } }, h(ConsoleIcon, { name: "folder", size: 14 }), t("files.newFolder")),
              transfers.length > 0 ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setUploadOpen(true) }, `上传任务 ${transfers.filter((x) => x.status === "done").length}/${transfers.length}`) : null
            )
          ),
          h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px", borderBottom: "1px solid var(--dsw-alias-border-l1)", fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } },
            h("span", { className: "tiana-tabular" }, selected.length > 0 ? `已选择 ${selected.length} 项` : `当前页 ${items.length} 项`),
            selected.length > 0 ? h("button", { type: "button", className: "tiana-btn tiana-btn-danger tiana-btn-small", onClick: () => setDeletePaths(selected) }, t("files.deleteSelected")) : h("span", null, t("console.sortedByName"))
          ),
          loading ? h("div", { style: { padding: "20px" } }, h("div", { className: "tiana-c-skeleton" })) : items.length === 0 ? h(
            "div",
            { style: { textAlign: "center", padding: "40px 16px", color: "var(--dsw-alias-label-secondary)" } },
            h(ConsoleIcon, { name: "folder", size: 28 }),
            h("p", { style: { margin: "8px 0 4px", fontWeight: 600, color: "var(--dsw-alias-label-primary)" } }, t("files.emptyTitle")),
            h("p", { style: { margin: 0, fontSize: "12px" } }, t("files.emptyHint"))
          ) : h(
            ScrollTableWrap,
            { borderless: true },
            h(
              "table",
              { className: "tiana-c-table" },
              h(
                "thead",
                null,
                h(
                  "tr",
                  null,
                  h("th", { style: { width: "36px" } }, h("input", { type: "checkbox", "aria-label": t("console.selectAllPage"), checked: allSelected, onChange: () => setSelected(allSelected ? [] : items.map((x) => x.path)) })),
                  h("th", null, t("console.nameLabel")),
                  h("th", { className: "tiana-c-nowrap" }, t("console.sizeCol")),
                  h("th", { className: "tiana-c-nowrap" }, t("console.modifiedCol")),
                  h("th", { className: "tiana-c-nowrap", style: { textAlign: "right" } }, t("console.actionsCol"))
                )
              ),
              h(
                "tbody",
                null,
                ...items.map(
                  (item) => h(
                    "tr",
                    { key: item.path },
                    h("td", null, h("input", { type: "checkbox", "aria-label": `选择 ${nameOf(item.path)}`, checked: selected.includes(item.path), onChange: () => setSelected((prev) => prev.includes(item.path) ? prev.filter((p) => p !== item.path) : [...prev, item.path]) })),
                    h(
                      "td",
                      null,
                      h(
                        "button",
                        { type: "button", className: "tiana-c-link-btn", style: { display: "inline-flex", alignItems: "center", gap: "8px", wordBreak: "break-all" }, onClick: () => item.kind === "directory" ? navigateDir(item.path) : openPreview(item) },
                        h(ConsoleIcon, { name: item.kind === "directory" ? "folder" : "file", size: 16 }),
                        nameOf(item.path)
                      )
                    ),
                    h("td", { className: "tiana-tabular" }, item.kind === "directory" ? "—" : formatBytes(item.size)),
                    h("td", { className: "tiana-tabular", style: { fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, formatFullTime(item.modified_at)),
                    h(
                      "td",
                      { style: { textAlign: "right", whiteSpace: "nowrap" } },
                      item.kind === "file" ? h("a", { href: `/api/tiana/files/content?path=${encodeURIComponent(item.path)}&download=1`, download: nameOf(item.path), className: "tiana-icon-btn", "aria-label": `下载 ${nameOf(item.path)}` }, h(ConsoleIcon, { name: "download", size: 14 })) : null,
                      " ",
                      h("button", { type: "button", className: "tiana-icon-btn is-danger", "aria-label": `删除 ${nameOf(item.path)}`, onClick: () => setDeletePaths([item.path]) }, h(ConsoleIcon, { name: "trash", size: 14 }))
                    )
                  )
                )
              )
            )
          ),
          h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", borderTop: "1px solid var(--dsw-alias-border-l1)", fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } },
            h("span", null, t("files.footerNote")),
            h(
              "div",
              { style: { display: "flex", gap: "6px" } },
              cursor ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => navigateDir(path, "") }, t("console.firstPage")) : null,
              nextCursor ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => navigateDir(path, nextCursor) }, t("console.nextPage")) : null
            )
          )
        ),
        // New Folder Modal
        h(
          ModalDialog,
          {
            open: folderOpen,
            title: t("files.newFolder"),
            closeDisabled: folderBusy,
            onClose: () => setFolderOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: folderBusy, onClick: () => setFolderOpen(false) }, t("console.cancel")),
              h("button", { type: "submit", form: "tiana-new-folder-form", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: folderBusy }, folderBusy ? t("console.creating") : t("console.create"))
            )
          },
          h(
            "form",
            { id: "tiana-new-folder-form", onSubmit: createFolder },
            h(
              "div",
              { className: "tiana-c-field" },
              h("label", null, t("console.folderName")),
              h("input", { className: "tiana-c-input", value: folderName, disabled: folderBusy, "aria-invalid": folderError ? "true" : void 0, onChange: (e) => {
                setFolderName(e.target.value);
                setFolderError("");
              } }),
              folderError ? h("span", { className: "tiana-c-field-error" }, folderError) : null
            )
          )
        ),
        // Upload Queue Modal (inline conflict confirmation — NO nested modal!)
        h(
          ModalDialog,
          {
            open: uploadOpen,
            title: t("files.uploadTitle"),
            size: "lg",
            onClose: () => setUploadOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => fileInputRef.current?.click() }, t("files.addMore")),
              h(
                "button",
                {
                  type: "button",
                  className: "tiana-btn tiana-btn-primary tiana-btn-small",
                  disabled: !transfers.some((tr) => tr.status === "ready") || transfers.some((tr) => tr.status === "uploading"),
                  onClick: () => {
                    void (async () => {
                      for (const tr of transfersRef.current.filter((x) => x.status === "ready")) {
                        await runUpload(tr, false);
                      }
                    })();
                  }
                },
                t("files.startUpload")
              )
            )
          },
          ...transfers.map(
            (tr) => h(
              "div",
              { key: tr.id, className: "tiana-c-panel", style: { padding: "12px" } },
              h(
                "div",
                { className: "tiana-c-field" },
                h("label", null, t("console.savePath")),
                h("input", { className: "tiana-c-input tiana-c-mono", value: tr.path, disabled: tr.status !== "ready", onChange: (e) => patchTransfer(tr.id, { path: e.target.value }) })
              ),
              h("div", { className: "tiana-tabular", style: { marginTop: "6px", fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, `${formatBytes(tr.file.size)} · ${{ ready: "等待上传", uploading: "上传中…", done: "上传完成", conflict: "同名文件", too_large: "超过上限", error: "未完成", cancelled: "已取消" }[tr.status]}`),
              tr.error ? h("div", { role: "alert", className: "tiana-c-field-error", style: { marginTop: "4px" } }, tr.error) : null,
              tr.status === "conflict" && tr.confirmReplace ? h(
                "div",
                { className: "tiana-inline-conflict", role: "alert" },
                h("strong", null, t("files.conflictTitle")),
                h("p", { style: { margin: "4px 0 8px" } }, t("files.conflictBody")),
                h(
                  "div",
                  { style: { display: "flex", gap: "8px" } },
                  h("button", { type: "button", className: "tiana-btn tiana-btn-danger tiana-btn-small", onClick: () => void runUpload(tr, true) }, t("files.confirmReplace")),
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => patchTransfer(tr.id, { status: "cancelled", confirmReplace: false }) }, t("console.cancel"))
                )
              ) : null,
              tr.uploadId && (tr.status === "error" || tr.status === "cancelled") ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginTop: "6px" }, onClick: () => void checkUpload(tr) }, t("files.checkResult")) : null
            )
          )
        ),
        // Preview Modal
        h(
          ModalDialog,
          {
            open: Boolean(previewItem),
            title: previewItem ? nameOf(previewItem.path) : "",
            size: "lg",
            onClose: () => setPreviewItem(null),
            footer: previewItem ? h("a", { href: `/api/tiana/files/content?path=${encodeURIComponent(previewItem.path)}&download=1`, download: nameOf(previewItem.path), className: "tiana-btn tiana-btn-primary tiana-btn-small", style: { textDecoration: "none" } }, h(ConsoleIcon, { name: "download", size: 14 }), t("files.download")) : null
          },
          previewItem ? /\.(?:png|jpe?g|gif|webp|avif|bmp)$/i.test(previewItem.path) ? h("img", { src: `/api/tiana/files/content?path=${encodeURIComponent(previewItem.path)}`, alt: nameOf(previewItem.path), style: { maxWidth: "100%", maxHeight: "55vh", objectFit: "contain", display: "block", margin: "0 auto" } }) : /\.(?:txt|md|csv|json|log|ya?ml|toml)$/i.test(previewItem.path) && Number(previewItem.size) <= 256 * 1024 ? previewError ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, previewError) : h("pre", { className: "tiana-c-mono tiana-scroll-box", style: { margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-all" } }, previewText ?? t("console.loading")) : h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, t("files.previewUnsupported")) : null
        ),
        // Delete Confirm
        h(ConfirmDialog, {
          open: deletePaths.length > 0,
          title: t("files.deleteTitle"),
          body: "文件删除后不可恢复；删除文件夹不会删除其中的文件。",
          confirmLabel: t("files.deleteConfirm"),
          cancelLabel: t("console.cancel"),
          danger: true,
          busy: deleteBusy,
          onConfirm: handleDelete,
          onCancel: () => setDeletePaths([])
        }, h("ul", { style: { margin: 0, paddingLeft: "18px", fontSize: "12px" } }, ...deletePaths.map((p) => h("li", { key: p, className: "tiana-c-mono" }, nameOf(p)))))
      );
    };
  }

  // src/client/views/third-party.js
  function createThirdPartyView(React, ui) {
    const {
      h,
      ConsoleIcon,
      apiCall,
      formatCompute,
      formatFullTime,
      ModalDialog,
      ConfirmDialog,
      PageHeader,
      StatusBadge,
      ErrorBanner,
      TabBar,
      ScrollTableWrap,
      SafeMarkdown
    } = ui;
    function formatQuantity(value, rule) {
      try {
        const units = BigInt(value ?? "0");
        if (rule !== "audio_samples") return `${units.toLocaleString("zh-CN")} 次`;
        const whole = units / 16000n;
        const frac = (units % 16000n * 625n).toString().padStart(7, "0").replace(/0+$/, "");
        return `${whole.toLocaleString("zh-CN")}${frac ? `.${frac}` : ""} 秒`;
      } catch {
        return String(value ?? "—");
      }
    }
    function formatPeriod(period) {
      return { day: "自然日", week: "自然周", month: "自然月" }[period] || "空间周期";
    }
    function ProviderIcon({ iconUrl }) {
      const [failed, setFailed] = React.useState(false);
      if (!iconUrl || failed) {
        return h("span", { className: "tiana-provider-icon-wrap", "aria-hidden": true }, h(ConsoleIcon, { name: "plugs", size: 14 }));
      }
      const proxied = `/api/tiana/third-party/provider-icon?url=${encodeURIComponent(iconUrl)}`;
      return h(
        "span",
        { className: "tiana-provider-icon-wrap" },
        h("img", { src: proxied, alt: "", width: 20, height: 20, onError: () => setFailed(true) })
      );
    }
    return function ThirdPartyView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
      const [tab, setTab] = React.useState("catalog");
      const [catalog, setCatalog] = React.useState(null);
      const [catLoading, setCatLoading] = React.useState(true);
      const [catError, setCatError] = React.useState("");
      const [selectedCategory, setSelectedCategory] = React.useState("");
      const [selectedProvider, setSelectedProvider] = React.useState("");
      const [togglingSlug, setTogglingSlug] = React.useState("");
      const [docSlug, setDocSlug] = React.useState("");
      const [docData, setDocData] = React.useState(null);
      const [docLoading, setDocLoading] = React.useState(false);
      const [docError, setDocError] = React.useState("");
      const [keys, setKeys] = React.useState([]);
      const [keysLoading, setKeysLoading] = React.useState(false);
      const [keysError, setKeysError] = React.useState("");
      const [revealed, setRevealed] = React.useState([]);
      const [createOpen, setCreateOpen] = React.useState(false);
      const [keyName, setKeyName] = React.useState("");
      const [revoking, setRevoking] = React.useState(null);
      const [keyBusy, setKeyBusy] = React.useState(false);
      const loadCatalog = React.useCallback(async (signal) => {
        setCatLoading(true);
        setCatError("");
        try {
          const data = await apiCall("/api/tiana/third-party/catalog", { signal });
          if (!signal?.aborted) setCatalog(data);
        } catch (e) {
          if (!signal?.aborted) setCatError(e.message || "无法读取服务目录，请重试。");
        } finally {
          if (!signal?.aborted) setCatLoading(false);
        }
      }, []);
      const loadKeys = React.useCallback(async (signal) => {
        setKeysLoading(true);
        setKeysError("");
        try {
          const data = await apiCall("/api/tiana/third-party/keys", { signal });
          if (!signal?.aborted) setKeys(Array.isArray(data) ? data : data?.items ?? []);
        } catch (e) {
          if (!signal?.aborted) setKeysError(e.message || "无法读取 API Key，请重试。");
        } finally {
          if (!signal?.aborted) setKeysLoading(false);
        }
      }, []);
      React.useEffect(() => {
        const ac = new AbortController();
        setDocSlug("");
        setDocData(null);
        setSelectedCategory("");
        setSelectedProvider("");
        setRevealed([]);
        void loadCatalog(ac.signal);
        return () => {
          ac.abort();
          setRevealed([]);
        };
      }, [spaceGeneration, loadCatalog]);
      React.useEffect(() => {
        if (tab !== "keys") {
          setRevealed([]);
          return;
        }
        const ac = new AbortController();
        void loadKeys(ac.signal);
        return () => {
          ac.abort();
          setRevealed([]);
        };
      }, [tab, spaceGeneration, loadKeys]);
      async function openDoc(slug) {
        setDocSlug(slug);
        setDocLoading(true);
        setDocError("");
        setDocData(null);
        try {
          const data = await apiCall(`/api/tiana/third-party/docs?slug=${encodeURIComponent(slug)}`);
          setDocData(data);
        } catch (e) {
          setDocError(e.message || "读取 API 文档失败，请重试。");
        } finally {
          setDocLoading(false);
        }
      }
      async function toggleCategory(cat, enabled) {
        if (togglingSlug) return;
        setTogglingSlug(cat.slug);
        setCatError("");
        try {
          await apiCall("/api/tiana/third-party/category", { method: "POST", body: { slug: cat.slug, enabled } });
          onNotice?.(`${enabled ? "已开启" : "已关闭"} ${cat.name}`);
          await loadCatalog();
        } catch (e) {
          setCatError(e.message || "更新服务分类失败，请重试。");
        } finally {
          setTogglingSlug("");
        }
      }
      async function createKey(e) {
        e.preventDefault();
        if (!keyName.trim() || keyBusy) return;
        setKeyBusy(true);
        try {
          await apiCall("/api/tiana/third-party/keys/create", { method: "POST", body: { name: keyName.trim() } });
          setCreateOpen(false);
          setKeyName("");
          onNotice?.("已创建 API Key。");
          await loadKeys();
        } catch (err) {
          setKeysError(err.message);
        } finally {
          setKeyBusy(false);
        }
      }
      async function revokeKey() {
        if (!revoking || keyBusy) return;
        setKeyBusy(true);
        try {
          await apiCall("/api/tiana/third-party/keys/revoke", { method: "POST", body: { id: String(revoking.id) } });
          setRevealed((prev) => prev.filter((id) => id !== String(revoking.id)));
          setRevoking(null);
          onNotice?.("API Key 已撤销。");
          await loadKeys();
        } catch (err) {
          setKeysError(err.message);
        } finally {
          setKeyBusy(false);
        }
      }
      if (docSlug) {
        return h(
          "div",
          { className: "tiana-console-wrap" },
          h(
            "button",
            { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginBottom: "14px" }, onClick: () => setDocSlug("") },
            h(ConsoleIcon, { name: "arrowLeft", size: 14 }),
            t("tp.backCatalog")
          ),
          docLoading ? h("div", { className: "tiana-c-skeleton", style: { height: "200px" } }) : docError ? h(ErrorBanner, { message: docError, onRetry: () => void openDoc(docSlug), retryLabel: t("console.retry") }) : docData ? h("div", { className: "tiana-c-panel" }, h("h2", { style: { marginTop: 0 } }, docData.title || docSlug), h(SafeMarkdown, { markdown: docData.markdown || "", t })) : null
        );
      }
      const categories = (catalog?.categories ?? []).slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const providers = catalog?.providers ?? [];
      const apis = catalog?.apis ?? [];
      const currentCat = categories.find((c) => c.slug === selectedCategory);
      const catApis = currentCat ? apis.filter((a) => String(a.category_id) === String(currentCat.id)) : apis;
      const scopedProviders = currentCat ? providers.filter((p) => catApis.some((a) => String(a.provider_id) === String(p.id))) : providers;
      const currentProv = scopedProviders.find((p) => p.slug === selectedProvider);
      const filteredApis = currentProv ? catApis.filter((a) => String(a.provider_id) === String(currentProv.id)) : catApis;
      const renderCategoryCard = (row, compact = false) => {
        const entries = apis.filter((a) => String(a.category_id) === String(row.id));
        const provNames = providers.filter((p) => entries.some((a) => String(a.provider_id) === String(p.id))).map((p) => p.name).join("、");
        return h(
          "section",
          { key: row.slug, className: "tiana-c-card", "aria-label": row.name },
          h("div", { style: { display: "flex", alignItems: "center", gap: "8px" } }, h(ConsoleIcon, { name: "plugs", size: 18 }), h("strong", { style: { fontSize: "14px" } }, row.name)),
          h("p", { style: { margin: 0, fontSize: "12px", lineHeight: "18px", color: "var(--dsw-alias-label-secondary)" } }, row.description),
          h("div", { className: "tiana-tabular", style: { display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--dsw-alias-label-secondary)", marginTop: "auto" } }, h("span", null, provNames || "—"), h("span", null, `${entries.length} 个 API`)),
          h(
            "div",
            { style: { display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid var(--dsw-alias-border-l1)", paddingTop: "10px", marginTop: "4px" } },
            !compact ? h("button", { type: "button", className: "tiana-c-link-btn", style: { fontSize: "12px" }, onClick: () => setSelectedCategory(row.slug) }, `${t("tp.viewApis")} ›`) : h("span", null),
            h(
              "div",
              { style: { display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px" } },
              h("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, !row.eligible ? t("tp.ineligible") : row.enabled ? t("tp.enabled") : t("tp.disabled")),
              h(
                "button",
                {
                  type: "button",
                  role: "switch",
                  className: "tiana-switch",
                  "aria-label": `开启 ${row.name}`,
                  "aria-checked": Boolean(row.enabled),
                  disabled: !row.eligible || Boolean(togglingSlug),
                  onClick: () => void toggleCategory(row, !row.enabled)
                },
                h("span", { className: "tiana-switch-thumb", "aria-hidden": true })
              )
            )
          )
        );
      };
      return h(
        "div",
        { className: "tiana-console-wrap" },
        h(PageHeader, { title: t("tp.title"), subtitle: t("tp.subtitle"), spaceName, showSpacePill }),
        h(TabBar, {
          ariaLabel: t("tp.title"),
          activeId: tab,
          onSelect: setTab,
          tabs: [
            { id: "catalog", label: t("tp.tab.catalog") },
            { id: "keys", label: t("tp.tab.keys") }
          ]
        }),
        tab === "catalog" ? h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: "14px" } },
          h(ErrorBanner, { message: catError, onRetry: () => void loadCatalog(), retryLabel: t("console.retry") }),
          catLoading ? h("div", { className: "tiana-c-grid" }, h("div", { className: "tiana-c-skeleton", style: { height: "140px" } }), h("div", { className: "tiana-c-skeleton", style: { height: "140px" } })) : h(
            React.Fragment,
            null,
            h(
              "div",
              { className: "tiana-c-toolbar" },
              h(
                "select",
                { className: "tiana-c-select", "aria-label": "分类筛选", value: selectedCategory, onChange: (e) => {
                  setSelectedCategory(e.target.value);
                  setSelectedProvider("");
                } },
                h("option", { value: "" }, t("tp.allCategories")),
                ...categories.map((c) => h("option", { key: c.slug, value: c.slug }, c.name))
              ),
              h(
                "select",
                { className: "tiana-c-select", "aria-label": "供应商筛选", value: selectedProvider, onChange: (e) => setSelectedProvider(e.target.value) },
                h("option", { value: "" }, t("tp.allProviders")),
                ...scopedProviders.map((p) => h("option", { key: p.slug, value: p.slug }, p.name))
              ),
              selectedCategory || selectedProvider ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                setSelectedCategory("");
                setSelectedProvider("");
              } }, t("tp.viewAllCategories")) : null
            ),
            selectedCategory || selectedProvider ? h(
              React.Fragment,
              null,
              currentCat ? h("div", { className: "tiana-c-grid" }, renderCategoryCard(currentCat, true)) : null,
              h(
                ScrollTableWrap,
                null,
                h(
                  "table",
                  { className: "tiana-c-table" },
                  h("thead", null, h("tr", null, h("th", null, t("console.apiCol")), h("th", null, t("console.providerCol")), h("th", null, t("console.quotaCol")), h("th", null, t("console.priceCol")), h("th", null, t("console.docsCol")))),
                  h(
                    "tbody",
                    null,
                    ...filteredApis.map((api) => {
                      const prov = providers.find((p) => String(p.id) === String(api.provider_id));
                      return h(
                        "tr",
                        { key: api.slug },
                        h("td", null, h("strong", null, api.name), h("div", { className: "tiana-c-subline tiana-c-mono" }, api.slug)),
                        h("td", null, h("span", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } }, h(ProviderIcon, { iconUrl: prov?.icon }), prov?.name || "—")),
                        h("td", { className: "tiana-tabular" }, `${formatQuantity(api.quota, api.rule)} / ${formatPeriod(api.period)}`),
                        h("td", { className: "tiana-tabular" }, api.price ? `${formatQuantity(api.price.units, api.rule)} / ${formatCompute(api.price.compute)} 算力` : "—"),
                        h("td", null, h("button", { type: "button", className: "tiana-c-link-btn", style: { fontSize: "12px" }, onClick: () => void openDoc(api.slug) }, t("tp.viewDocs")))
                      );
                    })
                  )
                )
              )
            ) : categories.length === 0 ? h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, "暂无服务分类。") : h("div", { className: "tiana-c-grid" }, ...categories.map((c) => renderCategoryCard(c)))
          )
        ) : h(
          "div",
          { className: "tiana-c-panel" },
          h(
            "div",
            { className: "tiana-c-panel-head" },
            h("span", { style: { fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("tp.keys.hint")),
            h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
              setKeyName("");
              setCreateOpen(true);
            } }, h(ConsoleIcon, { name: "plus", size: 14 }), t("tp.keys.create"))
          ),
          h(ErrorBanner, { message: keysError, onRetry: () => void loadKeys(), retryLabel: t("console.retry") }),
          keysLoading ? h("div", { className: "tiana-c-skeleton" }) : keys.length === 0 ? h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, t("tp.keys.empty")) : h(
            ScrollTableWrap,
            null,
            h(
              "table",
              { className: "tiana-c-table" },
              h("thead", null, h("tr", null, h("th", null, t("console.nameLabel")), h("th", null, "API Key"), h("th", null, t("console.createdAtLabel")), h("th", null, t("console.statusLabel")), h("th", null, ""))),
              h(
                "tbody",
                null,
                ...keys.map((row) => {
                  const id = String(row.id);
                  const open = revealed.includes(id);
                  return h(
                    "tr",
                    { key: id },
                    h("td", null, row.name || "API Key"),
                    h(
                      "td",
                      null,
                      h(
                        "span",
                        { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                        h("code", { className: "tiana-c-mono" }, row.revoked_at ? "—" : open ? row.key : "api-••••••••••••••••"),
                        !row.revoked_at ? h(
                          React.Fragment,
                          null,
                          h("button", { type: "button", className: "tiana-icon-btn", "aria-label": `${open ? "隐藏" : "显示"} ${row.name}`, onClick: () => setRevealed((prev) => open ? prev.filter((x) => x !== id) : [...prev, id]) }, h(ConsoleIcon, { name: open ? "eyeOff" : "eye", size: 14 })),
                          h("button", { type: "button", className: "tiana-icon-btn", "aria-label": `复制 ${row.name}`, onClick: () => {
                            void navigator.clipboard?.writeText(row.key).then(() => onNotice?.("已复制 API Key。")).catch(() => onNotice?.("复制失败，请显示后手动复制。"));
                          } }, h(ConsoleIcon, { name: "copy", size: 14 }))
                        ) : null
                      )
                    ),
                    h("td", { className: "tiana-tabular" }, formatFullTime(row.created_at)),
                    h("td", null, h(StatusBadge, { tone: row.revoked_at ? "muted" : "ok", label: row.revoked_at ? t("tokens.revoked") : t("tokens.active") })),
                    h("td", { style: { textAlign: "right" } }, !row.revoked_at ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setRevoking(row) }, t("tokens.revoke")) : null)
                  );
                })
              )
            )
          )
        ),
        h(
          ModalDialog,
          {
            open: createOpen,
            title: t("tp.keys.create"),
            closeDisabled: keyBusy,
            onClose: () => setCreateOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: keyBusy, onClick: () => setCreateOpen(false) }, t("console.cancel")),
              h("button", { type: "submit", form: "tiana-tp-create-key", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: keyBusy || !keyName.trim() }, keyBusy ? t("console.creating") : t("tp.keys.create"))
            )
          },
          h("form", { id: "tiana-tp-create-key", onSubmit: createKey }, h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: keyName, onChange: (e) => setKeyName(e.target.value), required: true })))
        ),
        h(ConfirmDialog, {
          open: Boolean(revoking),
          title: t("tp.keys.revokeTitle"),
          body: `${t("tp.keys.revokeBody")}（${revoking?.name || ""}）`,
          confirmLabel: t("tp.keys.revokeConfirm"),
          cancelLabel: t("console.cancel"),
          danger: true,
          busy: keyBusy,
          onConfirm: revokeKey,
          onCancel: () => setRevoking(null)
        })
      );
    };
  }

  // src/client/views/secrets.js
  function createSecretsView(React, ui) {
    const {
      h,
      ConsoleIcon,
      apiCall,
      formatBytes,
      formatCompute,
      formatFullTime,
      instanceStateMeta,
      ModalDialog,
      ConfirmDialog,
      PageHeader,
      StatusBadge,
      CopyChip,
      ErrorBanner,
      PaginationBar,
      TabBar,
      ScrollTableWrap,
      InstanceMetricsSection
    } = ui;
    return function SecretsView({
      t,
      spaceGeneration,
      spaceName,
      showSpacePill,
      consoleOrigin,
      setDirty,
      confirmLeaveIfDirty,
      onNotice
    }) {
      const [details, setDetails] = React.useState(null);
      const [uninitialized, setUninitialized] = React.useState(false);
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const [tab, setTab] = React.useState("overview");
      const [usage, setUsage] = React.useState(null);
      const [retrying, setRetrying] = React.useState(false);
      const [listLoaded, setListLoaded] = React.useState(false);
      const [listLoading, setListLoading] = React.useState(false);
      const [listError, setListError] = React.useState("");
      const [secretItems, setSecretItems] = React.useState([]);
      const [nextCursor, setNextCursor] = React.useState("");
      const [cursors, setCursors] = React.useState([""]);
      const [keywordInput, setKeywordInput] = React.useState("");
      const [activeQuery, setActiveQuery] = React.useState("");
      const [editTarget, setEditTarget] = React.useState(null);
      const [editKey, setEditKey] = React.useState("");
      const [editValue, setEditValue] = React.useState("");
      const [showValue, setShowValue] = React.useState(false);
      const [keyTouched, setKeyTouched] = React.useState(false);
      const [saving, setSaving] = React.useState(false);
      const [saveError, setSaveError] = React.useState("");
      const [deleteTarget, setDeleteTarget] = React.useState(null);
      const [deleting, setDeleting] = React.useState(false);
      const consoleSecretsUrl = `${consoleOrigin || "https://console.tianacloud.com"}/console/secrets`;
      const clearEditorMemory = React.useCallback(() => {
        setEditTarget(null);
        setEditKey("");
        setEditValue("");
        setShowValue(false);
        setKeyTouched(false);
        setSaveError("");
        setDirty?.(false);
      }, [setDirty]);
      const loadDetails = React.useCallback(async (signal) => {
        setLoading(true);
        setError("");
        try {
          const data = await apiCall("/api/tiana/secrets/details", { signal });
          if (signal?.aborted) return;
          setDetails(data);
          setUninitialized(false);
          if (data?.instance?.id && data.instance.product_state === "ACTIVE") {
            apiCall(`/api/tiana/instances/usage?id=${encodeURIComponent(data.instance.id)}`, { signal }).then((u) => {
              if (!signal?.aborted) setUsage(u);
            }).catch(() => void 0);
          }
        } catch (err) {
          if (signal?.aborted) return;
          if (err.code === "SECRETS_NOT_INITIALIZED" || err.status === 404) {
            setUninitialized(true);
            setDetails(null);
          } else {
            setError(err.message || "密钥库状态读取失败，请重试。");
          }
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, []);
      React.useEffect(() => {
        const ac = new AbortController();
        setTab("overview");
        setListLoaded(false);
        setSecretItems([]);
        setCursors([""]);
        setNextCursor("");
        setKeywordInput("");
        setActiveQuery("");
        clearEditorMemory();
        void loadDetails(ac.signal);
        return () => {
          ac.abort();
          clearEditorMemory();
        };
      }, [spaceGeneration, loadDetails, clearEditorMemory]);
      React.useEffect(() => {
        const state = details?.instance?.product_state;
        if (!state || !["PENDING", "UNKNOWN"].includes(state)) return;
        const timer = window.setTimeout(() => void loadDetails(), 2e3);
        return () => window.clearTimeout(timer);
      }, [details, loadDetails]);
      const loadSecrets = React.useCallback(async (after = "", q = activeQuery, nextCursors = [""]) => {
        setListLoading(true);
        setListError("");
        try {
          const qs = new URLSearchParams({ page_size: "50" });
          if (q) qs.set("keyword", q);
          if (after) qs.set("after", after);
          const data = await apiCall(`/api/tiana/secrets/list?${qs}`);
          setListLoaded(true);
          setSecretItems(Array.isArray(data?.items) ? data.items : []);
          setNextCursor(data?.next_cursor || "");
          setActiveQuery(q);
          setCursors(nextCursors);
        } catch (err) {
          setListError(err.message || "读取密钥列表失败，请重试。");
        } finally {
          setListLoading(false);
        }
      }, [activeQuery]);
      function switchTab(nextTab) {
        if (nextTab === tab) return;
        confirmLeaveIfDirty(() => {
          clearEditorMemory();
          setTab(nextTab);
        });
      }
      function openEditor(existingKey = "") {
        setEditTarget(existingKey);
        setEditKey(existingKey);
        setEditValue("");
        setShowValue(false);
        setKeyTouched(false);
        setSaveError("");
        setDirty?.(false);
      }
      const isKeyValid = Boolean(editTarget) || /^[a-z0-9_/-]+$/.test(editKey);
      async function handleSaveSecret(e) {
        e.preventDefault();
        setKeyTouched(true);
        if (!isKeyValid || saving) return;
        setSaving(true);
        setSaveError("");
        try {
          const result = await apiCall("/api/tiana/secrets/set", {
            method: "POST",
            body: { key: editKey, value: editValue }
          });
          const ver = result?.version ? ` v${result.version}` : "";
          onNotice?.(result?.changed === false ? `密钥值未变化，当前版本${ver}` : `密钥已保存，当前版本${ver}`);
          clearEditorMemory();
          if (listLoaded) void loadSecrets("", activeQuery, [""]);
        } catch (err) {
          setSaveError(err.message || "保存密钥失败，请刷新核实。");
        } finally {
          setSaving(false);
        }
      }
      async function handleDeleteSecret() {
        if (!deleteTarget || deleting) return;
        setDeleting(true);
        try {
          await apiCall("/api/tiana/secrets/remove", { method: "POST", body: { key: deleteTarget } });
          setDeleteTarget(null);
          onNotice?.("密钥已删除。");
          if (listLoaded) void loadSecrets("", activeQuery, [""]);
        } catch (err) {
          setListError(err.message || "删除密钥失败，请重试。");
        } finally {
          setDeleting(false);
        }
      }
      async function handleRetryInit() {
        if (!details?.job_id || retrying) return;
        setRetrying(true);
        try {
          await apiCall("/api/tiana/jobs/retry", { method: "POST", body: { id: details.job_id } });
          void loadDetails();
        } catch (err) {
          setError(err.message || "重试未完成，请刷新状态核实。");
        } finally {
          setRetrying(false);
        }
      }
      const instance = details?.instance;
      const isEnabled = instance?.enabled !== false;
      return h(
        "div",
        { className: "tiana-console-wrap" },
        h(PageHeader, {
          title: t("sec.title"),
          subtitle: t("sec.subtitle"),
          spaceName,
          showSpacePill,
          primaryAction: instance?.product_state === "ACTIVE" ? h(
            "a",
            {
              href: consoleSecretsUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "tiana-btn tiana-btn-ghost tiana-btn-small",
              style: { textDecoration: "none" }
            },
            h(ConsoleIcon, { name: "external", size: 14 }),
            t("sec.goConsolePlain")
          ) : null
        }),
        h(ErrorBanner, { message: error, onRetry: () => void loadDetails(), retryLabel: t("console.retry") }),
        loading ? h("div", { style: { display: "flex", flexDirection: "column", gap: "10px" } }, h("div", { className: "tiana-c-skeleton" }), h("div", { className: "tiana-c-skeleton" })) : uninitialized ? h(
          "div",
          { className: "tiana-c-panel", style: { textAlign: "center", padding: "42px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" } },
          h("div", { className: "tiana-auth-icon" }, h(ConsoleIcon, { name: "lock", size: 22 })),
          h("h2", { style: { margin: 0, fontSize: "17px", fontWeight: 600 } }, t("sec.uninitTitle")),
          h("p", { style: { margin: 0, maxWidth: "480px", fontSize: "13px", lineHeight: "20px", color: "var(--dsw-alias-label-secondary)" } }, t("sec.uninitBody")),
          h(
            "div",
            { style: { display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginTop: "6px" } },
            h(
              "a",
              {
                href: consoleSecretsUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "tiana-btn tiana-btn-primary",
                style: { textDecoration: "none" }
              },
              h(ConsoleIcon, { name: "external", size: 15 }),
              t("sec.goConsoleInit")
            ),
            h(
              "button",
              { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: () => void loadDetails() },
              h(ConsoleIcon, { name: "refresh", size: 15 }),
              t("sec.refreshStatus")
            )
          )
        ) : instance && instance.product_state !== "ACTIVE" ? h(
          "div",
          { className: "tiana-c-panel" },
          h("h2", { className: "tiana-c-panel-title" }, instance.product_state === "FAILED" ? "密钥库启用失败" : "正在启用密钥库"),
          h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, instance.last_error_message || "请等待创建任务完成。"),
          instance.product_state === "FAILED" ? h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: retrying, onClick: handleRetryInit }, retrying ? "重试中…" : "重试启用") : null
        ) : instance ? h(
          React.Fragment,
          null,
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "6px" } },
            h("code", { className: "tiana-c-mono", style: { color: "var(--dsw-alias-label-secondary)" } }, instance.id),
            h(CopyChip, { value: instance.id, t })
          ),
          h(TabBar, {
            ariaLabel: t("sec.title"),
            activeId: tab,
            onSelect: switchTab,
            tabs: [
              { id: "overview", label: t("sec.tab.overview") },
              { id: "secrets", label: t("sec.tab.secrets") },
              { id: "monitoring", label: t("sec.tab.monitoring") }
            ]
          }),
          tab === "overview" ? h(
            "div",
            { className: "tiana-c-grid-2" },
            h(
              "div",
              { className: "tiana-c-panel" },
              h(
                "div",
                { className: "tiana-c-panel-head" },
                h("h3", { className: "tiana-c-panel-title" }, t("console.basicInfo")),
                h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => void loadDetails() }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh"))
              ),
              h(
                "div",
                { className: "tiana-c-kv" },
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.nameLabel")), h("span", { className: "tiana-c-kv-val" }, t("sec.title"))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.statusLabel")), h("span", { className: "tiana-c-kv-val" }, h(StatusBadge, instanceStateMeta(instance, t)))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.createdAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(instance.created_at))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.updatedAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(instance.updated_at))),
                h(
                  "div",
                  { className: "tiana-c-kv-row" },
                  h("span", { className: "tiana-c-kv-label" }, t("sec.countLabel")),
                  h(
                    "span",
                    { className: "tiana-c-kv-val tiana-tabular" },
                    details.secret_count === null || details.secret_count === void 0 ? "待确认" : `${details.secret_count} 个`,
                    details.secret_count_observed_at ? h("div", { style: { fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, `${t("sec.observedAt")}：${formatFullTime(details.secret_count_observed_at)}`) : null
                  )
                )
              )
            ),
            h(
              "div",
              { className: "tiana-c-panel" },
              h("div", { className: "tiana-c-panel-head" }, h("h3", { className: "tiana-c-panel-title" }, t("console.usageTitle"))),
              h(
                "div",
                { className: "tiana-c-kv" },
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.storageLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular", style: { fontSize: "18px", fontWeight: 600 } }, formatBytes(usage?.storage_used))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.computeLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular", style: { fontSize: "18px", fontWeight: 600 } }, formatCompute(usage?.compute_used))),
                usage?.updated_at ? h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("sec.observedAt")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(usage.updated_at))) : null
              )
            )
          ) : tab === "secrets" ? h(
            "div",
            { className: "tiana-c-panel" },
            h(
              "div",
              { className: "tiana-c-panel-head" },
              h(
                "form",
                {
                  onSubmit: (e) => {
                    e.preventDefault();
                    void loadSecrets("", keywordInput.trim(), [""]);
                  },
                  style: { display: "flex", gap: "8px", flexWrap: "wrap", flex: "1 1 240px" }
                },
                h("input", {
                  className: "tiana-c-input",
                  style: { maxWidth: "280px" },
                  placeholder: t("console.searchSecretPlaceholder"),
                  "aria-label": t("console.searchSecretPlaceholder"),
                  value: keywordInput,
                  disabled: !isEnabled || listLoading,
                  onChange: (e) => setKeywordInput(e.target.value)
                }),
                h("button", { type: "submit", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: !isEnabled || listLoading }, t("console.searchBtn")),
                listLoaded ? h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: !isEnabled || listLoading, onClick: () => void loadSecrets("", activeQuery, [""]) }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh")) : null
              ),
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: !isEnabled, onClick: () => openEditor("") },
                h(ConsoleIcon, { name: "plus", size: 14 }),
                t("sec.add")
              )
            ),
            h(ErrorBanner, { message: listError, onRetry: () => void loadSecrets(cursors.at(-1) || "", activeQuery, cursors), retryLabel: t("console.retry") }),
            !listLoaded ? h(
              "div",
              { style: { textAlign: "center", padding: "36px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" } },
              h(ConsoleIcon, { name: "lock", size: 28 }),
              h("strong", { style: { fontSize: "14px" } }, t("sec.wakeTitle")),
              h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)", maxWidth: "400px" } }, t("sec.wakeHint")),
              h(
                "button",
                {
                  type: "button",
                  className: "tiana-btn tiana-btn-primary tiana-btn-small",
                  disabled: !isEnabled || listLoading,
                  onClick: () => void loadSecrets("", keywordInput.trim(), [""])
                },
                listLoading ? t("console.loading") : t("sec.wakeBtn")
              )
            ) : listLoading ? h("div", { className: "tiana-c-skeleton" }) : secretItems.length === 0 ? h("p", { style: { textAlign: "center", padding: "24px 0", fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, activeQuery ? t("console.noSecretMatch") : t("console.noSecretsYet")) : h(
              React.Fragment,
              null,
              h(
                ScrollTableWrap,
                null,
                h(
                  "table",
                  { className: "tiana-c-table" },
                  h("thead", null, h("tr", null, h("th", null, t("sec.keyCol")), h("th", null, t("sec.versionCol")), h("th", { style: { textAlign: "right" } }, t("console.actionsCol")))),
                  h(
                    "tbody",
                    null,
                    ...secretItems.map(
                      (entry) => h(
                        "tr",
                        { key: entry.key },
                        h("td", { className: "tiana-c-mono", style: { wordBreak: "break-all" } }, entry.key),
                        h("td", { className: "tiana-tabular", style: { color: "var(--dsw-alias-label-secondary)" } }, `v${entry.version}`),
                        h(
                          "td",
                          { style: { textAlign: "right", whiteSpace: "nowrap" } },
                          h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: !isEnabled, onClick: () => openEditor(entry.key) }, t("sec.update")),
                          " ",
                          h("button", { type: "button", className: "tiana-icon-btn is-danger", disabled: !isEnabled, "aria-label": `删除 ${entry.key}`, onClick: () => setDeleteTarget(entry.key) }, h(ConsoleIcon, { name: "trash", size: 14 }))
                        )
                      )
                    )
                  )
                )
              ),
              h(PaginationBar, {
                page: cursors.length,
                hasNext: Boolean(nextCursor),
                busy: listLoading,
                onPrev: () => {
                  const prev = cursors.slice(0, -1);
                  void loadSecrets(prev.at(-1) || "", activeQuery, prev);
                },
                onNext: () => void loadSecrets(nextCursor, activeQuery, [...cursors, nextCursor]),
                t
              })
            ),
            h("p", { style: { margin: "12px 0 0", fontSize: "11px", color: "var(--dsw-alias-label-secondary)" } }, t("sec.consoleNote"))
          ) : h(InstanceMetricsSection, { instanceId: instance.id, branch: "main", spaceGeneration, t })
        ) : null,
        // Add / Update Secret Modal
        h(
          ModalDialog,
          {
            open: editTarget !== null,
            title: editTarget ? t("sec.update") : t("sec.add"),
            closeDisabled: saving,
            onClose: clearEditorMemory,
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: saving, onClick: clearEditorMemory }, t("console.cancel")),
              h("button", { type: "submit", form: "tiana-secret-editor-form", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: saving || !isKeyValid }, saving ? t("console.saving") : t("console.save"))
            )
          },
          h(
            "form",
            { id: "tiana-secret-editor-form", onSubmit: handleSaveSecret, style: { display: "flex", flexDirection: "column", gap: "12px" } },
            h(
              "div",
              { className: "tiana-c-field" },
              h("label", { htmlFor: "tiana-sec-key" }, t("sec.keyCol")),
              h("input", {
                id: "tiana-sec-key",
                className: "tiana-c-input tiana-c-mono",
                value: editKey,
                readOnly: Boolean(editTarget),
                disabled: saving,
                placeholder: t("sec.keyPlaceholder"),
                "aria-invalid": keyTouched && !isKeyValid ? "true" : void 0,
                "aria-describedby": "tiana-sec-key-hint",
                onBlur: () => setKeyTouched(true),
                onChange: (e) => {
                  setEditKey(e.target.value);
                  setDirty?.(true);
                }
              }),
              h("span", { id: "tiana-sec-key-hint", className: keyTouched && !isKeyValid ? "tiana-c-field-error" : "tiana-c-field-hint" }, t("sec.keyHint"))
            ),
            h(
              "div",
              { className: "tiana-c-field" },
              h(
                "div",
                { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                h("label", { htmlFor: "tiana-sec-val" }, t("sec.valueLabel")),
                h(
                  "button",
                  { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setShowValue((v) => !v) },
                  h(ConsoleIcon, { name: showValue ? "eyeOff" : "eye", size: 14 }),
                  showValue ? t("console.hide") : t("console.show")
                )
              ),
              h("textarea", {
                id: "tiana-sec-val",
                className: "tiana-c-textarea tiana-c-mono",
                rows: 5,
                autoComplete: "off",
                disabled: saving,
                style: showValue ? void 0 : { WebkitTextSecurity: "disc" },
                value: editValue,
                placeholder: t("console.secretValuePlaceholder"),
                onChange: (e) => {
                  setEditValue(e.target.value);
                  setDirty?.(true);
                }
              }),
              h("span", { className: "tiana-c-field-hint" }, t("sec.valueHint"))
            ),
            saveError ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, saveError) : null
          )
        ),
        // Delete Secret Confirm
        h(ConfirmDialog, {
          open: Boolean(deleteTarget),
          title: t("sec.deleteTitle"),
          body: t("sec.deleteBody"),
          confirmLabel: t("sec.deleteConfirm"),
          cancelLabel: t("console.cancel"),
          danger: true,
          busy: deleting,
          onConfirm: handleDeleteSecret,
          onCancel: () => setDeleteTarget(null)
        }, h("code", { className: "tiana-c-mono", style: { wordBreak: "break-all" } }, deleteTarget || ""))
      );
    };
  }

  // src/client/views/repositories.js
  function createRepositoriesView(React, ui) {
    const {
      h,
      ConsoleIcon,
      apiCall,
      formatBytes,
      formatCompute,
      formatFullTime,
      formatRelativeTime,
      instanceStateMeta,
      ModalDialog,
      ConfirmDialog,
      DangerInstanceDeleteDialog,
      PageHeader,
      StatusBadge,
      CopyChip,
      ErrorBanner,
      PaginationBar,
      TabBar,
      ScrollTableWrap,
      TokenPanel,
      InstanceMetricsSection
    } = ui;
    return function RepositoriesView({ t, spaceGeneration, spaceName, showSpacePill, onNotice }) {
      const [viewMode, setViewMode] = React.useState("table");
      const [searchInput, setSearchInput] = React.useState("");
      const [search, setSearch] = React.useState("");
      const [groupId, setGroupId] = React.useState("");
      const [groups, setGroups] = React.useState([]);
      const [page, setPage] = React.useState(1);
      const [totalPages, setTotalPages] = React.useState(1);
      const [items, setItems] = React.useState([]);
      const [usageMap, setUsageMap] = React.useState({});
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState("");
      const [createOpen, setCreateOpen] = React.useState(false);
      const [createName, setCreateName] = React.useState("");
      const [createNotes, setCreateNotes] = React.useState("");
      const [createBusy, setCreateBusy] = React.useState(false);
      const [createError, setCreateError] = React.useState("");
      const [selectedId, setSelectedId] = React.useState("");
      const [detail, setDetail] = React.useState(null);
      const [linkedApp, setLinkedApp] = React.useState(null);
      const [detailLoading, setDetailLoading] = React.useState(false);
      const [detailError, setDetailError] = React.useState("");
      const [tab, setTab] = React.useState("overview");
      const [browseLoaded, setBrowseLoaded] = React.useState(false);
      const [browseMode, setBrowseMode] = React.useState("files");
      const [refs, setRefs] = React.useState([]);
      const [currentRef, setCurrentRef] = React.useState("main");
      const [treePath, setTreePath] = React.useState("");
      const [entries, setEntries] = React.useState([]);
      const [commits, setCommits] = React.useState([]);
      const [fileContent, setFileContent] = React.useState(null);
      const [browseLoading, setBrowseLoading] = React.useState(false);
      const [browseError, setBrowseError] = React.useState("");
      const [editOpen, setEditOpen] = React.useState(false);
      const [editName, setEditName] = React.useState("");
      const [editNotes, setEditNotes] = React.useState("");
      const [toggleTarget, setToggleTarget] = React.useState(null);
      const [deleteOpen, setDeleteOpen] = React.useState(false);
      const [deleteError, setDeleteError] = React.useState("");
      const [actionBusy, setActionBusy] = React.useState(false);
      const loadList = React.useCallback(async (p = page, q = search, g = groupId, signal) => {
        setLoading(true);
        setError("");
        try {
          const qs = new URLSearchParams({ engine: "git", page: String(p), page_size: "20" });
          if (q) qs.set("search", q);
          if (g) qs.set("group_id", g);
          const [data, grp] = await Promise.all([
            apiCall(`/api/tiana/instances?${qs}`, { signal }),
            apiCall("/api/tiana/groups?page=1&page_size=50", { signal }).catch(() => ({ items: [] }))
          ]);
          if (signal?.aborted) return;
          const list = Array.isArray(data?.items) ? data.items : [];
          setItems(list);
          setTotalPages(Math.max(1, Number(data?.total_pages || 1)));
          setGroups(Array.isArray(grp?.items) ? grp.items : []);
          if (list.length > 0) {
            const uqs = new URLSearchParams();
            for (const it of list) uqs.append("instance_id", it.id);
            apiCall(`/api/tiana/usage?${uqs}`, { signal }).then((u) => {
              if (signal?.aborted) return;
              const map = {};
              for (const row of u?.instances ?? []) map[row.instance_id] = row;
              setUsageMap(map);
            }).catch(() => void 0);
          }
        } catch (e) {
          if (!signal?.aborted) setError(e.message || "无法加载代码仓库，请重试。");
        } finally {
          if (!signal?.aborted) setLoading(false);
        }
      }, [page, search, groupId]);
      const loadDetail = React.useCallback(async (id, signal) => {
        setDetailLoading(true);
        setDetailError("");
        setLinkedApp(null);
        setBrowseLoaded(false);
        setEntries([]);
        setCommits([]);
        setFileContent(null);
        try {
          const d = await apiCall(`/api/tiana/instances/detail?id=${encodeURIComponent(id)}`, { signal });
          if (signal?.aborted) return;
          setDetail(d);
          apiCall("/api/tiana/instances?engine=web&page=1&page_size=50", { signal }).then((w) => {
            if (signal?.aborted) return;
            const hit = (w?.items ?? []).find((x) => x.web?.git_instance_id === id);
            setLinkedApp(hit ? hit.display_name : null);
          }).catch(() => void 0);
        } catch (e) {
          if (!signal?.aborted) setDetailError(e.status === 404 ? t("repo.notFound") : e.message);
        } finally {
          if (!signal?.aborted) setDetailLoading(false);
        }
      }, [t]);
      React.useEffect(() => {
        const ac = new AbortController();
        setSelectedId("");
        setDetail(null);
        setTab("overview");
        setBrowseLoaded(false);
        setPage(1);
        setSearch("");
        setSearchInput("");
        setGroupId("");
        void loadList(1, "", "", ac.signal);
        return () => ac.abort();
      }, [spaceGeneration]);
      async function wakeAndBrowse(refName = currentRef, nextPath = "", mode = browseMode) {
        const inst = detail?.instance;
        if (!inst?.endpoint_id) return;
        setBrowseLoading(true);
        setBrowseError("");
        setFileContent(null);
        try {
          let targetRef = refName;
          if (!browseLoaded) {
            const refData = await apiCall(`/api/tiana/git/refs?id=${encodeURIComponent(inst.id)}&endpoint_id=${encodeURIComponent(inst.endpoint_id)}`);
            const allRefs = [...refData?.branches ?? [], ...refData?.tags ?? []].map((r) => r.name || r);
            setRefs(allRefs);
            if (allRefs.length > 0 && !allRefs.includes(targetRef)) targetRef = allRefs[0];
            setCurrentRef(targetRef);
          }
          if (mode === "files") {
            const qs = new URLSearchParams({ id: inst.id, endpoint_id: inst.endpoint_id, ref: targetRef });
            if (nextPath) qs.set("path", nextPath);
            const treeData = await apiCall(`/api/tiana/git/tree?${qs}`);
            setEntries(Array.isArray(treeData?.entries) ? treeData.entries : []);
            setTreePath(nextPath);
          } else {
            const qs = new URLSearchParams({ id: inst.id, endpoint_id: inst.endpoint_id, ref: targetRef });
            const commitData = await apiCall(`/api/tiana/git/commits?${qs}`);
            setCommits(Array.isArray(commitData?.items) ? commitData.items : []);
          }
          setBrowseLoaded(true);
        } catch (e) {
          setBrowseError(e.message || "读取仓库内容失败，请重试。");
        } finally {
          setBrowseLoading(false);
        }
      }
      async function openBlob(entryName) {
        const inst = detail?.instance;
        if (!inst?.endpoint_id) return;
        const fullPath = treePath ? `${treePath}/${entryName}` : entryName;
        setBrowseLoading(true);
        setBrowseError("");
        try {
          const qs = new URLSearchParams({ id: inst.id, endpoint_id: inst.endpoint_id, ref: currentRef, path: fullPath });
          const blob = await apiCall(`/api/tiana/git/blob?${qs}`);
          setFileContent({ path: fullPath, text: typeof blob?.content === "string" ? blob.content : blob?.raw || "" });
        } catch (e) {
          setBrowseError(e.message);
        } finally {
          setBrowseLoading(false);
        }
      }
      async function handleCreate(e) {
        e.preventDefault();
        if (!createName.trim() || createBusy) return;
        setCreateBusy(true);
        setCreateError("");
        try {
          const res = await apiCall("/api/tiana/instances/create", {
            method: "POST",
            body: { display_name: createName.trim(), notes: createNotes.trim(), engine: "git", product_family: "agentic" }
          });
          setCreateOpen(false);
          setCreateName("");
          setCreateNotes("");
          onNotice?.("已提交代码仓库创建任务。");
          if (res?.instance_id) {
            setSelectedId(res.instance_id);
            setTab("overview");
            void loadDetail(res.instance_id);
          } else {
            void loadList(1, search, groupId);
          }
        } catch (err) {
          setCreateError(err.message);
        } finally {
          setCreateBusy(false);
        }
      }
      if (selectedId) {
        const inst = detail?.instance;
        const repoUrl = inst?.endpoint_id ? `tiana://${inst.endpoint_id}.db.service.tianacloud.com/repo.git` : "";
        return h(
          "div",
          { className: "tiana-console-wrap" },
          h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", style: { marginBottom: "12px" }, onClick: () => {
            setSelectedId("");
            setDetail(null);
          } }, h(ConsoleIcon, { name: "arrowLeft", size: 14 }), t("repo.title")),
          detailLoading ? h("div", { className: "tiana-c-skeleton", style: { height: "160px" } }) : detailError || !inst ? h(ErrorBanner, { message: detailError || t("repo.notFound"), onRetry: () => void loadDetail(selectedId), retryLabel: t("console.retry") }) : h(
            React.Fragment,
            null,
            h(
              "div",
              { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" } },
              h("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" } }, h("h1", { className: "tiana-c-title", style: { fontSize: "20px" } }, inst.display_name), h(StatusBadge, instanceStateMeta(inst, t))),
              h(
                "div",
                { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
                inst.product_state === "ACTIVE" ? h("button", { type: "button", className: "tiana-btn tiana-btn-warn tiana-btn-small", disabled: inst.deletion_pending || !inst.enabled && inst.access?.admin_blocked, onClick: () => setToggleTarget(!inst.enabled) }, inst.enabled ? t("console.disable") : t("console.enable")) : null,
                h("button", { type: "button", className: "tiana-btn tiana-btn-danger tiana-btn-small", disabled: inst.deletion_pending, onClick: () => {
                  setDeleteError("");
                  setDeleteOpen(true);
                } }, t("repo.deleteBtn"))
              )
            ),
            h("div", { style: { display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" } }, h("code", { className: "tiana-c-mono", style: { color: "var(--dsw-alias-label-secondary)" } }, inst.id), h(CopyChip, { value: inst.id, t })),
            h(TabBar, {
              ariaLabel: t("repo.title"),
              activeId: tab,
              onSelect: setTab,
              tabs: [
                { id: "overview", label: t("repo.tab.overview") },
                { id: "browse", label: t("repo.tab.browse") },
                { id: "metrics", label: t("repo.tab.metrics") },
                { id: "connection", label: t("repo.tab.connection") }
              ]
            }),
            tab === "overview" ? h(
              "div",
              { className: "tiana-c-panel" },
              h("div", { className: "tiana-c-panel-head" }, h("h3", { className: "tiana-c-panel-title" }, t("console.basicInfo")), h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => {
                setEditName(inst.display_name || "");
                setEditNotes(inst.notes || "");
                setEditOpen(true);
              } }, t("console.edit"))),
              h(
                "div",
                { className: "tiana-c-kv" },
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.nameLabel")), h("span", { className: "tiana-c-kv-val" }, inst.display_name)),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.notesLabel")), h("span", { className: "tiana-c-kv-val" }, inst.notes || t("console.noNotes"))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("repo.linkedWeb")), h("span", { className: "tiana-c-kv-val" }, linkedApp || t("console.none"))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.createdAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(inst.created_at))),
                h("div", { className: "tiana-c-kv-row" }, h("span", { className: "tiana-c-kv-label" }, t("console.updatedAtLabel")), h("span", { className: "tiana-c-kv-val tiana-tabular" }, formatFullTime(inst.updated_at)))
              )
            ) : tab === "browse" ? inst.enabled === false ? h("div", { className: "tiana-c-alert is-warn" }, "仓库已停用，请先启用后再浏览。") : h(
              "div",
              { className: "tiana-c-panel", style: { display: "flex", flexDirection: "column", gap: "12px" } },
              h(ErrorBanner, { message: browseError, onRetry: () => void wakeAndBrowse(currentRef, treePath, browseMode), retryLabel: t("console.retry") }),
              !browseLoaded ? h(
                "div",
                { style: { textAlign: "center", padding: "36px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" } },
                h(ConsoleIcon, { name: "gitBranch", size: 28 }),
                h("strong", { style: { fontSize: "14px" } }, t("repo.browse.wakeTitle")),
                h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("repo.browse.wakeHint")),
                h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: browseLoading, onClick: () => void wakeAndBrowse() }, browseLoading ? t("console.wakingRepo") : t("repo.browse.wakeBtn"))
              ) : h(
                React.Fragment,
                null,
                h(
                  "div",
                  { className: "tiana-c-toolbar" },
                  h("select", { className: "tiana-c-select", "aria-label": "分支或标签", value: currentRef, onChange: (e) => {
                    setCurrentRef(e.target.value);
                    void wakeAndBrowse(e.target.value, "", browseMode);
                  } }, ...(refs.length ? refs : [currentRef]).map((r) => h("option", { key: r, value: r }, r))),
                  h(
                    "div",
                    { className: "tiana-c-segmented" },
                    h("button", { type: "button", className: browseMode === "files" ? "is-active" : "", onClick: () => {
                      setBrowseMode("files");
                      void wakeAndBrowse(currentRef, "", "files");
                    } }, t("repo.browse.files")),
                    h("button", { type: "button", className: browseMode === "commits" ? "is-active" : "", onClick: () => {
                      setBrowseMode("commits");
                      void wakeAndBrowse(currentRef, "", "commits");
                    } }, t("repo.browse.commits"))
                  )
                ),
                browseLoading ? h("div", { className: "tiana-c-skeleton" }) : fileContent ? h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: "8px" } },
                  h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setFileContent(null) }, t("console.backToDir")), h(CopyChip, { value: fileContent.text, t })),
                  h("pre", { className: "tiana-c-mono tiana-scroll-box", style: { margin: 0, padding: "10px", borderRadius: "8px", background: "var(--dsw-alias-bg-base)", border: "1px solid var(--dsw-alias-border-l1)", whiteSpace: "pre-wrap" } }, fileContent.text)
                ) : browseMode === "files" ? entries.length === 0 ? h("p", { style: { fontSize: "13px", color: "var(--dsw-alias-label-secondary)" } }, t("repo.browse.emptyRepo")) : h(
                  ScrollTableWrap,
                  null,
                  h(
                    "table",
                    { className: "tiana-c-table" },
                    h(
                      "tbody",
                      null,
                      ...entries.map(
                        (entry) => h(
                          "tr",
                          { key: entry.name },
                          h(
                            "td",
                            null,
                            h(
                              "button",
                              { type: "button", className: "tiana-c-link-btn", style: { display: "inline-flex", alignItems: "center", gap: "8px" }, onClick: () => entry.kind === "directory" ? void wakeAndBrowse(currentRef, treePath ? `${treePath}/${entry.name}` : entry.name, "files") : void openBlob(entry.name) },
                              h(ConsoleIcon, { name: entry.kind === "directory" ? "folder" : "file", size: 15 }),
                              entry.name
                            )
                          )
                        )
                      )
                    )
                  )
                ) : h(
                  ScrollTableWrap,
                  null,
                  h(
                    "table",
                    { className: "tiana-c-table" },
                    h("thead", null, h("tr", null, h("th", null, t("console.commitVer")), h("th", null, t("console.commitMsg")), h("th", null, t("console.commitAuthor")), h("th", null, t("console.commitTime")))),
                    h(
                      "tbody",
                      null,
                      ...commits.map(
                        (c) => h("tr", { key: c.oid || c.id }, h("td", { className: "tiana-c-mono" }, String(c.oid || c.id || "").slice(0, 10)), h("td", null, c.message || "—"), h("td", null, c.author || "—"), h("td", { className: "tiana-tabular" }, formatFullTime(c.timestamp)))
                      )
                    )
                  )
                )
              )
            ) : tab === "metrics" ? h(InstanceMetricsSection, { instanceId: inst.id, branch: "main", spaceGeneration, t }) : h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "14px" } },
              h(
                "div",
                { className: "tiana-c-panel" },
                h("h3", { className: "tiana-c-panel-title", style: { marginBottom: "10px" } }, t("repo.conn.address")),
                h("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "10px" } }, h("code", { className: "tiana-c-mono" }, repoUrl || t("console.readyAfterAssign")), repoUrl ? h(CopyChip, { value: repoUrl, t }) : null),
                h("p", { style: { margin: "0 0 8px", fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("repo.conn.cloneHint")),
                repoUrl ? h("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } }, h("code", { className: "tiana-c-mono" }, `git clone ${repoUrl}`), h(CopyChip, { value: `git clone ${repoUrl}`, t })) : null
              ),
              inst.endpoint_id ? h(TokenPanel, { instanceId: inst.id, endpointId: inst.endpoint_id, title: t("console.repoTokens"), spaceGeneration, t }) : null
            ),
            h(
              ModalDialog,
              {
                open: editOpen,
                title: t("console.edit"),
                closeDisabled: actionBusy,
                onClose: () => setEditOpen(false),
                footer: h(
                  React.Fragment,
                  null,
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: () => setEditOpen(false) }, t("console.cancel")),
                  h("button", {
                    type: "button",
                    className: "tiana-btn tiana-btn-primary tiana-btn-small",
                    disabled: actionBusy || !editName.trim(),
                    onClick: () => {
                      setActionBusy(true);
                      apiCall("/api/tiana/instances/edit", { method: "POST", body: { id: inst.id, revision: detail.revision, display_name: editName.trim(), notes: editNotes.trim() } }).then((next) => {
                        setDetail(next);
                        setEditOpen(false);
                        onNotice?.("信息已更新。");
                      }).catch((e) => onNotice?.(e.message)).finally(() => setActionBusy(false));
                    }
                  }, t("console.save"))
                )
              },
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: editName, onChange: (e) => setEditName(e.target.value) })),
              h("div", { className: "tiana-c-field" }, h("label", null, t("console.notesLabel")), h("textarea", { className: "tiana-c-textarea", rows: 3, value: editNotes, onChange: (e) => setEditNotes(e.target.value) }))
            ),
            h(ConfirmDialog, {
              open: toggleTarget !== null,
              title: toggleTarget ? t("console.enableRepo") : t("console.disableRepo"),
              body: toggleTarget ? "启用后仓库将恢复克隆与推送访问。" : "停用后仓库将暂停克隆与推送，重新启用后恢复。",
              confirmLabel: toggleTarget ? t("console.enableRepo") : t("console.disableRepo"),
              cancelLabel: t("console.cancel"),
              danger: !toggleTarget,
              busy: actionBusy,
              onConfirm: () => {
                setActionBusy(true);
                apiCall("/api/tiana/instances/enabled", { method: "POST", body: { id: inst.id, enabled: toggleTarget } }).then(() => {
                  setToggleTarget(null);
                  void loadDetail(inst.id);
                }).catch((e) => onNotice?.(e.message)).finally(() => setActionBusy(false));
              },
              onCancel: () => setToggleTarget(null)
            }),
            h(DangerInstanceDeleteDialog, {
              open: deleteOpen,
              title: t("repo.deleteTitle"),
              body: t("repo.deleteBody"),
              targetName: inst.display_name,
              confirmLabel: t("repo.deleteBtn"),
              busy: actionBusy,
              error: deleteError,
              t,
              onConfirm: () => {
                setActionBusy(true);
                setDeleteError("");
                apiCall("/api/tiana/instances/delete", { method: "POST", body: { id: inst.id } }).then(() => {
                  setDeleteOpen(false);
                  onNotice?.("已提交删除仓库任务。");
                  setSelectedId("");
                  void loadList(1, search, groupId);
                }).catch((e) => setDeleteError(e.message)).finally(() => setActionBusy(false));
              },
              onCancel: () => setDeleteOpen(false)
            })
          )
        );
      }
      return h(
        "div",
        { className: "tiana-console-wrap" },
        h(PageHeader, {
          title: t("repo.title"),
          subtitle: t("repo.subtitle"),
          spaceName,
          showSpacePill,
          primaryAction: h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
            setCreateError("");
            setCreateOpen(true);
          } }, h(ConsoleIcon, { name: "plus", size: 14 }), t("repo.create")),
          toolbar: h(
            React.Fragment,
            null,
            h("form", { onSubmit: (e) => {
              e.preventDefault();
              setSearch(searchInput.trim());
              setPage(1);
              void loadList(1, searchInput.trim(), groupId);
            } }, h("input", { className: "tiana-c-input", style: { width: "210px" }, placeholder: t("console.search"), "aria-label": t("console.search"), value: searchInput, onChange: (e) => setSearchInput(e.target.value) })),
            h(
              "select",
              { className: "tiana-c-select", "aria-label": t("console.groupLabel"), value: groupId, onChange: (e) => {
                setGroupId(e.target.value);
                setPage(1);
                void loadList(1, search, e.target.value);
              } },
              h("option", { value: "" }, t("console.allGroups")),
              h("option", { value: "_" }, t("console.ungrouped")),
              ...groups.map((g) => h("option", { key: g.id, value: g.id }, g.name))
            ),
            h("button", { type: "button", className: "tiana-icon-btn", "aria-label": t("console.tableView"), onClick: () => setViewMode("table") }, h(ConsoleIcon, { name: "list", size: 14 })),
            h("button", { type: "button", className: "tiana-icon-btn", "aria-label": t("console.cardView"), onClick: () => setViewMode("cards") }, h(ConsoleIcon, { name: "grid", size: 14 })),
            h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: loading, onClick: () => void loadList(page, search, groupId) }, h(ConsoleIcon, { name: "refresh", size: 14 }), t("console.refresh"))
          )
        }),
        h(ErrorBanner, { message: error, onRetry: () => void loadList(page, search, groupId), retryLabel: t("console.retry") }),
        loading ? h("div", { style: { display: "flex", flexDirection: "column", gap: "8px" } }, h("div", { className: "tiana-c-skeleton" }), h("div", { className: "tiana-c-skeleton" })) : items.length === 0 ? h(
          "div",
          { className: "tiana-empty" },
          h("div", { className: "tiana-empty-title" }, search || groupId ? "没有匹配的代码仓库" : t("repo.emptyTitle")),
          h("div", { className: "tiana-empty-hint" }, search || groupId ? "请调整筛选条件重试。" : t("repo.emptyHint"))
        ) : viewMode === "table" ? h(
          ScrollTableWrap,
          null,
          h(
            "table",
            { className: "tiana-c-table" },
            h("thead", null, h("tr", null, h("th", null, t("console.nameLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.groupLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.statusLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.storageLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.computeLabel")), h("th", { className: "tiana-c-nowrap" }, t("console.updatedAtLabel")))),
            h(
              "tbody",
              null,
              ...items.map((item) => {
                const u = usageMap[item.id];
                return h(
                  "tr",
                  { key: item.id },
                  h(
                    "td",
                    null,
                    h("button", { type: "button", className: "tiana-c-link-btn tiana-c-name-ellipsis", title: item.display_name, onClick: () => {
                      setSelectedId(item.id);
                      setTab("overview");
                      void loadDetail(item.id);
                    } }, item.display_name),
                    h("div", { className: "tiana-c-subline" }, `${item.id}${item.notes ? ` · ${item.notes}` : ""}`)
                  ),
                  h("td", { className: "tiana-c-nowrap" }, item.group_name || t("console.ungrouped")),
                  h("td", { className: "tiana-c-nowrap" }, h(StatusBadge, instanceStateMeta(item, t))),
                  h("td", { className: "tiana-tabular tiana-c-nowrap" }, formatBytes(u?.storage_used)),
                  h("td", { className: "tiana-tabular tiana-c-nowrap" }, formatCompute(u?.compute_used)),
                  h("td", { className: "tiana-tabular tiana-c-nowrap", title: `${t("console.createdAtLabel")}：${formatFullTime(item.created_at)}
${t("console.updatedAtLabel")}：${formatFullTime(item.updated_at)}` }, formatRelativeTime(item.updated_at))
                );
              })
            )
          )
        ) : h(
          "div",
          { className: "tiana-c-grid" },
          ...items.map(
            (item) => h(
              "div",
              { key: item.id, className: "tiana-c-card" },
              h("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", alignItems: "center" } }, h("button", { type: "button", className: "tiana-c-link-btn tiana-c-name-ellipsis", title: item.display_name, onClick: () => {
                setSelectedId(item.id);
                setTab("overview");
                void loadDetail(item.id);
              } }, item.display_name), h(StatusBadge, instanceStateMeta(item, t))),
              h("div", { className: "tiana-c-subline" }, item.notes || t("console.noNotes")),
              h("div", { className: "tiana-tabular", style: { fontSize: "11px", color: "var(--dsw-alias-label-secondary)", marginTop: "auto" } }, formatRelativeTime(item.updated_at))
            )
          )
        ),
        h(PaginationBar, { page, totalPages, busy: loading, onPrev: () => {
          const p = Math.max(1, page - 1);
          setPage(p);
          void loadList(p, search, groupId);
        }, onNext: () => {
          const p = page + 1;
          setPage(p);
          void loadList(p, search, groupId);
        }, t }),
        h(
          ModalDialog,
          {
            open: createOpen,
            title: t("repo.create"),
            closeDisabled: createBusy,
            onClose: () => setCreateOpen(false),
            footer: h(
              React.Fragment,
              null,
              h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", disabled: createBusy, onClick: () => setCreateOpen(false) }, t("console.cancel")),
              h("button", { type: "submit", form: "tiana-create-repo-form", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: createBusy || !createName.trim() }, createBusy ? t("console.creating") : t("console.create"))
            )
          },
          h(
            "form",
            { id: "tiana-create-repo-form", onSubmit: handleCreate, style: { display: "flex", flexDirection: "column", gap: "12px" } },
            h("div", { className: "tiana-c-field" }, h("label", null, t("console.nameLabel")), h("input", { className: "tiana-c-input", value: createName, onChange: (e) => setCreateName(e.target.value), required: true })),
            h("div", { className: "tiana-c-field" }, h("label", null, t("console.notesLabel")), h("textarea", { className: "tiana-c-textarea", rows: 2, value: createNotes, onChange: (e) => setCreateNotes(e.target.value) })),
            createError ? h("div", { role: "alert", className: "tiana-c-alert is-error" }, createError) : null
          )
        )
      );
    };
  }

  // src/client/console-integration.js
  var CONSOLE_SECTIONS = /* @__PURE__ */ new Set([
    "functions",
    "third-party",
    "databases",
    "files",
    "secrets",
    "repositories"
  ]);
  function createConsoleModules(React) {
    const ui = createConsoleUI(React);
    const FunctionsView = createFunctionsView(React, ui);
    const DatabasesView = createDatabasesView(React, ui);
    const FilesView = createFilesView(React, ui);
    const ThirdPartyView = createThirdPartyView(React, ui);
    const SecretsView = createSecretsView(React, ui);
    const RepositoriesView = createRepositoriesView(React, ui);
    function ConsoleViewRouter(props) {
      const { section } = props;
      if (section === "functions") return React.createElement(FunctionsView, props);
      if (section === "databases") return React.createElement(DatabasesView, props);
      if (section === "files") return React.createElement(FilesView, props);
      if (section === "third-party") return React.createElement(ThirdPartyView, props);
      if (section === "secrets") return React.createElement(SecretsView, props);
      if (section === "repositories") return React.createElement(RepositoriesView, props);
      return null;
    }
    return {
      ui,
      ConsoleIcon: ui.ConsoleIcon,
      ConfirmDialog: ui.ConfirmDialog,
      ConsoleViewRouter
    };
  }

  // src/client/entry.js
  window.__ModuleLoader__.load({
    id: "@tianacloud/dsh-tiana",
    factory(require2) {
      const React = require2("react");
      const h = React.createElement;
      const { ConsoleIcon, ConfirmDialog, ConsoleViewRouter } = createConsoleModules(React);
      const NS = "tiana";
      const PANEL_ID = "tiana";
      const ACQUISITION_SOURCE = "dsh";
      const INSTALL_NOTICE_KEY = "tiana.pendingInstallNotice.v1";
      const SANDBOX_PREF_KEY = "tiana.localBuildSandbox.v1";
      function readSandboxPreference() {
        try {
          return window.localStorage.getItem(SANDBOX_PREF_KEY) !== "off";
        } catch {
          return true;
        }
      }
      function writeSandboxPreference(enabled) {
        try {
          window.localStorage.setItem(SANDBOX_PREF_KEY, enabled ? "on" : "off");
          window.dispatchEvent(new CustomEvent("tiana:sandbox-pref"));
        } catch {
        }
      }
      let getActiveLocale = () => typeof navigator !== "undefined" && typeof navigator.language === "string" ? navigator.language : "en";
      function withAcquisitionSource(rawUrl) {
        if (typeof rawUrl !== "string" || rawUrl.length === 0) return rawUrl;
        try {
          const url = new URL(rawUrl);
          if (!url.searchParams.has("_from")) {
            url.searchParams.set("_from", ACQUISITION_SOURCE);
          }
          return url.toString();
        } catch {
          return rawUrl;
        }
      }
      function readInstallNotice() {
        try {
          const raw = window.localStorage.getItem(INSTALL_NOTICE_KEY);
          if (!raw) return null;
          const value = JSON.parse(raw);
          if (!value || typeof value.sessionId !== "string" || typeof value.workspaceId !== "string") return null;
          return value;
        } catch {
          return null;
        }
      }
      function rememberInstallNotice(workspace) {
        const sessionId = workspace?.dshSession?.sessionId;
        if (typeof sessionId !== "string" || typeof workspace?.id !== "string") return;
        try {
          window.localStorage.setItem(INSTALL_NOTICE_KEY, JSON.stringify({
            workspaceId: workspace.id,
            sessionId,
            title: workspace.title ?? "Local project",
            directory: workspace.directory ?? "",
            createdAt: (/* @__PURE__ */ new Date()).toISOString()
          }));
          window.dispatchEvent(new CustomEvent("tiana:install-complete"));
        } catch {
        }
      }
      function clearInstallNotice() {
        try {
          window.localStorage.removeItem(INSTALL_NOTICE_KEY);
        } catch {
        }
      }
      const en = {
        ...consoleEn,
        panel: "Tiana",
        "nav.label": "Tiana sections",
        "nav.sites": "My sites",
        "local.stopPreview": "Stop preview",
        "local.popupBlocked": "Allow pop-ups, then click Open preview.",
        "nav.local": "Local projects",
        "nav.templates": "Templates",
        "nav.footer": "Tiana Cloud",
        "pagination.label": "Pages",
        "pagination.previous": "Previous page",
        "pagination.next": "Next page",
        "pagination.page": "Page",
        "common.close": "Dismiss",
        "common.cancel": "Cancel",
        "local.title": "Local projects",
        "local.subtitle": "Templates cloned into DSH workspaces on this machine.",
        "local.empty": "No local projects yet",
        "local.emptyHint": "Install a template with “Clone locally” and it will appear here.",
        "local.refresh": "Refresh local projects",
        "local.loadError": "Could not load local projects",
        "local.retry": "Retry",
        "local.openPreview": "Open preview",
        "local.startPreview": "Start preview",
        "local.retryPreview": "Retry preview",
        "local.building": "Building preview…",
        "local.openSession": "Open session",
        "local.workspace": "DSH workspace",
        "local.created": "Created",
        "local.count": "local projects",
        "local.status.ready": "Ready",
        "local.status.preparing": "Building",
        "local.status.failed": "Failed",
        "local.status.stopped": "Stopped",
        "local.sandbox.confined": "Sandboxed",
        "local.sandbox.unconfined": "Unconfined",
        "local.sandbox.toggle": "Sandbox build",
        "local.sandbox.toggleHint": "Confine template build writes with the DSH sandbox.",
        "local.sandbox.unsupported": "Sandbox is not supported on this machine",
        "sites.title": "Sites",
        "sites.subtitle": "Manage your Tiana web apps and the sites shared with you.",
        "sites.search": "Search names or instance IDs",
        "sites.tab.mine": "Your sites",
        "sites.tab.shared": "Shared with you",
        "sites.tab.all": "All",
        "sites.column.site": "Site",
        "sites.column.share": "Shared with",
        "sites.shared": "Shared with you",
        "sites.empty": "No sites found",
        "sites.emptyHint": "Try another search or switch tabs.",
        "sites.count": "sites",
        "templates.title": "Tiana marketplace",
        "templates.subtitle": "Pick a template, preview it, install it, or download its source.",
        "templates.search": "Search templates",
        "templates.refresh": "Refresh templates",
        "templates.category.all": "All",
        "templates.installs": "installs",
        "templates.copies": "customizations",
        "templates.author": "Author",
        "templates.official": "Official",
        "templates.noCover": "No cover",
        "templates.detail": "Template details",
        "templates.loadingMore": "Loading template page…",
        "templates.loadMoreError": "Could not load this template page.",
        "templates.retryMore": "Retry",
        "templates.allLoaded": "Last page",
        "templates.previewUnavailable": "Preview is unavailable for this template.",
        "templates.previewRemoteHint": "Remote mode shows a static preview (site CSP blocks preview scripts). Install or open locally for full interactivity.",
        "templates.copyPrompt": "Copy prompt",
        "templates.copiedPrompt": "Prompt copied",
        "templates.promptCopyFailed": "Automatic copy failed. Select the prompt below and copy it manually.",
        "templates.chooseInstall": "Install template",
        "templates.installLogin": "Sign in to install this template.",
        "templates.forkHint": "Choose an installation method.",
        "templates.cloneTitle": "Clone locally",
        "templates.cloneBody": "Download the source and make it your own.",
        "templates.cloneDir": "Target directory (optional)",
        "templates.cloneAction": "Clone locally",
        "templates.checkingLocal": "Checking local installs…",
        "templates.localDuplicateTitle": "Already installed locally",
        "templates.localDuplicateBody": "This template already has a local project. Open it, or clone another copy into a new folder.",
        "templates.openExisting": "Open existing",
        "templates.cloneAnother": "Clone another copy",
        "templates.newFolderName": "New folder name",
        "templates.newFolderHint": "Saved under ~/TianaTemplates/",
        "templates.newFolderInvalid": "Use a single folder name without slashes.",
        "templates.duplicateOpenFailed": "The existing local project could not be opened; open it from Tiana → Local projects.",
        "installComplete.title": "Local install complete",
        "installComplete.path": "Install path",
        "installComplete.body": "The project has been cloned and registered as a DSH workspace.",
        "installComplete.teach": "To open the preview later, use the “Preview” / “Start preview” button next to the conversation title. Starting it rebuilds when needed and then opens a new tab.",
        "installComplete.openPreview": "Open preview",
        "installComplete.startPreview": "Start preview",
        "installComplete.building": "Building preview…",
        "installComplete.retry": "Retry preview",
        "installComplete.opened": "Preview opened in a new tab.",
        "installComplete.close": "Got it",
        "installComplete.error": "The local preview could not be started.",
        "installComplete.localProjects": "You can also find it in Tiana → Local projects.",
        "templates.backToExisting": "Back to existing",
        "templates.cloning": "Cloning source…",
        "templates.sourceCloned": "Source cloned.",
        "templates.workspaceCreated": "Source cloned; DSH workspace registered.",
        "templates.workspaceFailed": "DSH workspace registration failed.",
        "templates.dshWorkspace": "DSH workspace",
        "templates.workspaceSwitch": "Refresh the Harness workspace list if needed, then switch to it.",
        "templates.guidedSession": "Guided session",
        "templates.sessionRefresh": "Refresh the Harness sidebar, then open the new session and tell it what you want to change.",
        "templates.sessionFailed": "The guided session could not be created.",
        "templates.sessionRenameFailed": "The session was created, but its guiding title could not be set.",
        "templates.sessionReadyFailed": "The titled session was created, but it could not be made visible as a session row.",
        "preview.button": "Preview",
        "preview.building": "Building preview…",
        "preview.start": "Start preview",
        "preview.retry": "Retry preview",
        "preview.failed": "Preview failed",
        "preview.title": "Open the Tiana cloned project preview",
        "preview.opening": "Opening preview…",
        "templates.phaseInstalling": "Installing dependencies…",
        "templates.phaseBuilding": "Building cloned app…",
        "templates.phaseDatabase": "Initializing local SQLite…",
        "templates.phaseStarting": "Starting preview…",
        "templates.phaseReady": "Preview ready",
        "templates.phaseFailed": "Build failed",
        "templates.phaseStopped": "Preview stopped",
        "templates.previewStopped": "The local preview stopped because the Host reloaded.",
        "templates.retryBuild": "Rebuild preview",
        "templates.localMockNote": "Local preview runs the built clone against a local SQLite mock; Tiana files, backend functions and cloud data are not available.",
        "templates.cloneFailed": "Could not clone the template.",
        "templates.previewOpen": "Open preview",
        "templates.clonePath": "Directory",
        "templates.installTianaTitle": "Install to a Tiana space",
        "templates.installTianaBody": "Install online and use it right away.",
        "templates.installTianaAction": "Open web install",
        "templates.preview": "Preview",
        "templates.install": "Install",
        "templates.count": "templates",
        "templates.empty": "No templates found",
        "templates.emptyHint": "Try another search or category.",
        "templates.footer": "Templates from the Tiana marketplace",
        "auth.checking": "Checking Tiana sign-in…",
        "auth.connected": "Connected to Tiana",
        "space.label": "Space",
        "space.loading": "Loading spaces…",
        "space.none": "No spaces available",
        "space.open": "Switch space",
        "account.settings": "Personal settings",
        "auth.loginNote": "Sign in here directly; no terminal command is needed.",
        "auth.pendingShort": "Continue sign-in",
        "auth.title": "Connect Tiana",
        "auth.body": "Sign in with your Tiana account to see your web apps and the template catalog.",
        "auth.login": "Sign in to Tiana",
        "auth.starting": "Starting sign-in…",
        "auth.pendingTitle": "Finish signing in",
        "auth.pendingBody": "Open the link below and approve access in Tiana. This panel continues automatically.",
        "auth.open": "Open sign-in page",
        "auth.copy": "Copy link",
        "auth.copied": "Copied",
        "auth.waiting": "Waiting for approval…",
        "auth.restart": "Start over",
        "auth.cancel": "Cancel sign-in",
        "auth.error": "Could not sign in",
        "auth.retry": "Retry",
        "auth.logout": "Sign out",
        "auth.note": "The plugin never asks for or stores your Tiana password.",
        "auth.cliMissing": "Tiana CLI is unavailable. Re-enable the plugin so its bootstrap can install it.",
        "auth.openHint": "The authorization page opened in a new window. If you do not see it, use the link below.",
        "auth.openFailed": "The authorization window did not open. Copy the link below and open it in your browser.",
        "auth.manualCopy": "Select the link below to copy it manually.",
        "auth.expired": "The sign-in link expired. Start again.",
        "auth.denied": "Sign-in was declined.",
        "auth.required": "Sign in to Tiana first.",
        "sites.owned": "Owned by you",
        "sites.sharedUnavailable": "Shared-with-you sites are not wired yet.",
        "sites.sharedUnavailableHint": "The Tiana CLI currently lists only your own web apps.",
        "sites.loading": "Loading sites…",
        "sites.loadError": "Could not load sites",
        "sites.retry": "Retry",
        "sites.open": "Open site",
        "sites.manage": "Manage in Tiana Console",
        "sites.delete": "Delete site",
        "sites.deleteTitle": "Delete site",
        "sites.deleteBody": "This deletes the Web instance and its current archive. Associated SQLite and Git resources are kept. This cannot be undone.",
        "sites.deleteHint": "The site will disappear after deletion is accepted; cleanup may continue in the background.",
        "sites.deleting": "Deleting…",
        "sites.noticeDeleted": "Site deletion was accepted.",
        "sites.actions": "Actions",
        "sites.refresh": "Refresh sites",
        "sites.disabled": "Disabled",
        "templates.loading": "Loading templates…",
        "templates.loadError": "Could not load templates",
        "templates.retry": "Retry",
        "bootstrap.title": "Setting up Tiana",
        "bootstrap.subtitle": "Preparing the Tiana CLI and official skills for first-time use.",
        "bootstrap.errorTitle": "Setup failed",
        "bootstrap.retry": "Retry setup",
        "bootstrap.retrying": "Retrying setup…",
        "bootstrap.step.check_cli": "Check local environment & Tiana CLI",
        "bootstrap.step.install_cli": "Install / update Tiana CLI",
        "bootstrap.step.install_skills": "Install official Tiana skills",
        "bootstrap.status.pending": "Pending",
        "bootstrap.status.running": "In progress",
        "bootstrap.status.done": "Done",
        "bootstrap.status.error": "Failed",
        "bootstrap.detail.missing": "CLI not found, installing",
        "bootstrap.detail.mirror": "Using China mirror for faster download",
        "bootstrap.detail.custom": "Using custom registry",
        "bootstrap.detail.version": "Version",
        "bootstrap.registryLabel": "Custom registry (optional force override)",
        "bootstrap.registryPlaceholder": "https://registry.npmmirror.com",
        "bootstrap.registryHint": "Leave empty for default local registry + China mirror fallback.",
        "bootstrap.registryInvalid": "Enter a valid http:// or https:// registry URL without spaces or query parameters."
      };
      const zh = {
        ...consoleZh,
        panel: "Tiana",
        "nav.label": "Tiana 导航",
        "nav.sites": "我的站点",
        "local.stopPreview": "停止预览",
        "local.popupBlocked": "请允许弹出标签页，或点击打开预览。",
        "nav.local": "本地项目",
        "nav.templates": "模板",
        "nav.footer": "Tiana Cloud",
        "common.close": "关闭",
        "common.cancel": "取消",
        "local.title": "本地项目",
        "local.subtitle": "克隆到本机 DSH 工作区的 Tiana 模板项目。",
        "local.empty": "还没有本地项目",
        "local.emptyHint": "在模板市场选择“克隆到本地”后，项目会出现在这里。",
        "local.refresh": "刷新本地项目",
        "local.loadError": "本地项目加载失败",
        "local.retry": "重试",
        "local.openPreview": "打开预览",
        "local.startPreview": "启动预览",
        "local.retryPreview": "重试预览",
        "local.building": "预览构建中…",
        "local.openSession": "打开会话",
        "local.workspace": "DSH 工作区",
        "local.created": "创建于",
        "local.count": "个本地项目",
        "local.status.ready": "可用",
        "local.status.preparing": "构建中",
        "local.status.failed": "失败",
        "local.status.stopped": "已停止",
        "local.sandbox.confined": "沙箱构建",
        "local.sandbox.unconfined": "未启用沙箱",
        "local.sandbox.toggle": "沙箱构建",
        "local.sandbox.toggleHint": "使用 DSH 沙箱限制模板构建时的文件写入范围。",
        "local.sandbox.unsupported": "本机不支持沙箱，无法开启",
        "sites.title": "站点",
        "sites.subtitle": "管理你的 Tiana Web 应用，或查看其他人分享给你的站点。",
        "pagination.label": "分页",
        "pagination.previous": "上一页",
        "pagination.next": "下一页",
        "pagination.page": "页码",
        "sites.search": "搜索名称或实例 ID",
        "sites.tab.mine": "你的网站",
        "sites.tab.shared": "与你共享",
        "sites.tab.all": "全部",
        "sites.column.site": "站点",
        "sites.column.share": "共享对象",
        "sites.shared": "与你共享",
        "sites.empty": "没有找到站点",
        "sites.emptyHint": "换个关键词，或切换到其他标签看看。",
        "sites.count": "个站点",
        "templates.title": "Tiana 应用市场",
        "templates.subtitle": "从市场挑选模板，预览后安装，或下载源码继续修改。",
        "templates.search": "搜索模板",
        "templates.refresh": "刷新模板",
        "templates.category.all": "全部",
        "templates.installs": "次安装",
        "templates.copies": "次定制",
        "templates.author": "作者",
        "templates.official": "官方",
        "templates.noCover": "暂无封面",
        "templates.detail": "模板详情",
        "templates.loadingMore": "正在加载模板页…",
        "templates.loadMoreError": "加载该页模板失败。",
        "templates.retryMore": "重试",
        "templates.allLoaded": "已到最后一页",
        "templates.previewUnavailable": "此模板暂不可预览。",
        "templates.previewRemoteHint": "远程模式仅展示静态预览（受站点安全策略限制不运行预览脚本）；完整交互请安装或本地打开。",
        "templates.copyPrompt": "复刻提示词",
        "templates.copiedPrompt": "提示词已复刻",
        "templates.promptCopyFailed": "自动复制失败，请选择下方提示词手动复刻。",
        "templates.chooseInstall": "安装模板",
        "templates.installLogin": "登录后即可安装模板。",
        "templates.forkHint": "选择一种安装方式",
        "templates.cloneTitle": "克隆到本地",
        "templates.cloneBody": "下载源码，自由修改。",
        "templates.cloneDir": "目标目录（可选）",
        "templates.cloneAction": "克隆到本地",
        "templates.checkingLocal": "正在检测本地安装…",
        "templates.localDuplicateTitle": "本地已安装该模板",
        "templates.localDuplicateBody": "这个模板已经有本地项目。可以直接打开已有项目，或在新文件夹里再克隆一份。",
        "templates.openExisting": "打开已有项目",
        "templates.cloneAnother": "再克隆一份",
        "templates.newFolderName": "新文件夹名称",
        "templates.newFolderHint": "保存到 ~/TianaTemplates/",
        "templates.newFolderInvalid": "请输入不含斜杠的单层文件夹名称。",
        "templates.duplicateOpenFailed": "已有本地项目无法打开；可以到 Tiana → 本地项目 中查看。",
        "installComplete.title": "本地安装完成",
        "installComplete.path": "安装路径",
        "installComplete.body": "项目已经克隆并注册为 DSH 工作区。",
        "installComplete.teach": "以后要再打开预览，点会话标题旁的「预览 / 启动预览」按钮；需要时会重新构建，完成后打开新标签页。",
        "installComplete.openPreview": "打开预览",
        "installComplete.startPreview": "启动预览",
        "installComplete.building": "预览构建中…",
        "installComplete.retry": "重试预览",
        "installComplete.opened": "预览已在新标签页打开。",
        "installComplete.close": "知道了",
        "installComplete.error": "本地预览启动失败。",
        "installComplete.localProjects": "也可以随时在 Tiana → 本地项目 中查看。",
        "templates.backToExisting": "返回已有项目",
        "templates.cloning": "正在克隆源码…",
        "templates.sourceCloned": "源码已克隆。",
        "templates.workspaceCreated": "源码已克隆，DSH 工作区已注册。",
        "templates.workspaceFailed": "DSH 工作区注册失败。",
        "templates.dshWorkspace": "DSH 工作区",
        "templates.workspaceSwitch": "如未出现，请刷新 Harness 左侧工作区列表后切换。",
        "templates.guidedSession": "引导会话",
        "templates.sessionRefresh": "刷新 Harness 侧边栏后打开新会话，直接告诉我想改什么。",
        "templates.sessionFailed": "引导会话创建失败。",
        "templates.sessionRenameFailed": "会话已创建，但引导标题设置失败。",
        "templates.sessionReadyFailed": "引导会话已创建，但空会话行标记失败。",
        "preview.button": "预览",
        "preview.building": "预览构建中…",
        "preview.start": "启动预览",
        "preview.retry": "重试预览",
        "preview.failed": "预览失败",
        "preview.title": "打开 Tiana 本地克隆项目预览",
        "preview.opening": "正在打开预览…",
        "templates.phaseInstalling": "正在安装依赖…",
        "templates.phaseBuilding": "正在构建克隆应用…",
        "templates.phaseDatabase": "正在初始化本地 SQLite…",
        "templates.phaseStarting": "正在启动预览…",
        "templates.phaseReady": "预览已就绪",
        "templates.phaseFailed": "构建失败",
        "templates.phaseStopped": "预览已停止",
        "templates.previewStopped": "Host 重载后本地预览已停止。",
        "templates.retryBuild": "重新构建预览",
        "templates.localMockNote": "本地预览运行构建后的克隆代码，数据库使用本地 SQLite mock；Tiana 文件库、后端 Functions 和云端数据不可用。",
        "templates.cloneFailed": "模板克隆失败。",
        "templates.previewOpen": "打开预览",
        "templates.clonePath": "目录",
        "templates.installTianaTitle": "安装到 Tiana 空间",
        "templates.installTianaBody": "在线安装，直接使用。",
        "templates.installTianaAction": "打开网页版安装",
        "templates.preview": "预览",
        "templates.install": "安装",
        "templates.count": "个模板",
        "templates.empty": "没有找到模板",
        "templates.emptyHint": "换个关键词或分类试试。",
        "templates.footer": "模板来自 Tiana 应用市场",
        "auth.checking": "正在检查 Tiana 登录状态…",
        "auth.connected": "已连接 Tiana",
        "space.label": "空间",
        "space.loading": "正在加载空间…",
        "space.none": "没有可用空间",
        "space.open": "切换空间",
        "account.settings": "个人设置",
        "auth.loginNote": "直接在这里登录即可，不需要在终端执行命令。",
        "auth.pendingShort": "继续登录",
        "auth.title": "连接 Tiana 账号",
        "auth.body": "登录 Tiana 账号后查看你的 Web 应用和模板目录。",
        "auth.login": "登录 Tiana",
        "auth.starting": "正在启动登录…",
        "auth.pendingTitle": "在浏览器中完成登录",
        "auth.pendingBody": "打开下面的链接并在 Tiana 中授权。插件会自动继续检查。",
        "auth.open": "打开登录页面",
        "auth.copy": "复制链接",
        "auth.copied": "已复制",
        "auth.waiting": "等待授权…",
        "auth.restart": "重新开始",
        "auth.cancel": "取消登录",
        "auth.error": "登录失败",
        "auth.retry": "重试",
        "auth.logout": "退出登录",
        "auth.note": "插件不会索取或保存你的 Tiana 密码。",
        "auth.cliMissing": "Tiana CLI 不可用，请重新启用插件以完成安装。",
        "auth.openHint": "授权页面已尝试在新窗口中打开。如果没有看到，请使用下面的链接。",
        "auth.openFailed": "授权窗口没有打开。请复制下面的链接，在浏览器中打开。",
        "auth.manualCopy": "也可以点击下面的链接手动选择并复制。",
        "auth.expired": "登录链接已失效，请重新开始。",
        "auth.denied": "登录被拒绝。",
        "auth.required": "请先登录 Tiana。",
        "sites.owned": "自己创建",
        "sites.sharedUnavailable": "与你共享的站点列表还未接入。",
        "sites.sharedUnavailableHint": "Tiana CLI 当前只提供自己创建的 Web 应用列表。",
        "sites.loading": "正在加载站点…",
        "sites.loadError": "站点加载失败",
        "sites.retry": "重试",
        "sites.open": "打开站点",
        "sites.manage": "在 Tiana 控制台管理",
        "sites.delete": "删除站点",
        "sites.deleteTitle": "删除站点",
        "sites.deleteBody": "将删除 Web 实例和当前归档；关联的 SQLite、Git 资源会保留。此操作不可撤销。",
        "sites.deleteHint": "删除受理后站点会从列表消失；后台清理可能仍在继续。",
        "sites.deleting": "正在删除…",
        "sites.noticeDeleted": "站点删除已受理。",
        "sites.actions": "操作",
        "sites.refresh": "刷新站点",
        "sites.disabled": "已停用",
        "templates.loading": "正在加载模板…",
        "templates.loadError": "模板加载失败",
        "templates.retry": "重试",
        "bootstrap.title": "正在初始化 Tiana",
        "bootstrap.subtitle": "首次使用正在准备 Tiana CLI 与官方技能，完成后即可使用。",
        "bootstrap.errorTitle": "初始化失败",
        "bootstrap.retry": "重试初始化",
        "bootstrap.retrying": "正在重试…",
        "bootstrap.step.check_cli": "检查本地环境与 Tiana CLI",
        "bootstrap.step.install_cli": "安装 / 更新 Tiana CLI",
        "bootstrap.step.install_skills": "安装官方 Tiana 技能",
        "bootstrap.status.pending": "等待中",
        "bootstrap.status.running": "进行中",
        "bootstrap.status.done": "已完成",
        "bootstrap.status.error": "失败",
        "bootstrap.detail.missing": "未检测到 CLI，准备安装",
        "bootstrap.detail.mirror": "已回退至中国镜像源加速下载",
        "bootstrap.detail.custom": "已使用自定义镜像源",
        "bootstrap.detail.version": "版本",
        "bootstrap.registryLabel": "自定义镜像源（可选，强制覆盖）",
        "bootstrap.registryPlaceholder": "https://registry.npmmirror.com",
        "bootstrap.registryHint": "留空则默认优先本机镜像源，失败自动回退中国镜像源。",
        "bootstrap.registryInvalid": "请输入有效的 http:// 或 https:// 镜像源地址（不能包含空格或查询参数）。"
      };
      const ACCENTS = {
        teal: { bg: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)" },
        blue: { bg: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)" },
        green: { bg: "linear-gradient(135deg, #166534 0%, #22c55e 100%)" },
        navy: { bg: "linear-gradient(135deg, #0f172a 0%, #334155 100%)" },
        orange: { bg: "linear-gradient(135deg, #c2410c 0%, #fb923c 100%)" },
        slate: { bg: "linear-gradient(135deg, #334155 0%, #64748b 100%)" },
        pink: { bg: "linear-gradient(135deg, #9d174d 0%, #ec4899 100%)" },
        violet: { bg: "linear-gradient(135deg, #5b21b6 0%, #8b5cf6 100%)" },
        cyan: { bg: "linear-gradient(135deg, #0e7490 0%, #06b6d4 100%)" },
        amber: { bg: "linear-gradient(135deg, #92400e 0%, #f59e0b 100%)" }
      };
      const SITE_TABS = [
        { id: "mine", key: "sites.tab.mine" },
        { id: "shared", key: "sites.tab.shared" },
        { id: "all", key: "sites.tab.all" }
      ];
      const DATE_FORMATTER = new Intl.DateTimeFormat(void 0, {
        month: "short",
        day: "numeric"
      });
      const ACCENT_KEYS = Object.keys(ACCENTS);
      function formatDate(value) {
        if (value === null || value === void 0) return "";
        const date = typeof value === "number" ? new Date(value) : new Date(String(value).includes("T") ? value : `${value}T12:00:00`);
        if (Number.isNaN(date.getTime())) return "";
        return DATE_FORMATTER.format(date);
      }
      function accentAt(index) {
        return ACCENT_KEYS[index % ACCENT_KEYS.length];
      }
      function mapSite(item, index) {
        const createdAt = item.created_at ?? item.createdAt ?? null;
        return {
          id: String(item.id ?? item.instance_id ?? index),
          title: item.name || item.id || "Untitled",
          updatedAt: typeof createdAt === "number" ? createdAt : createdAt,
          source: "mine",
          accent: accentAt(index),
          enabled: item.enabled !== false,
          endpoint: item.endpoint ?? null,
          consoleUrl: item.console_url ? withAcquisitionSource(item.console_url) : null,
          description: item.description ?? ""
        };
      }
      function mapTemplate(item, index, categoryNames) {
        const categoryId = item.category_id === null || item.category_id === void 0 ? "all" : String(item.category_id);
        const installs = item.counters?.install_count;
        const copies = item.counters?.copy_count;
        return {
          id: String(item.name ?? item.id ?? index),
          title: item.display_name || item.name || "Untitled",
          description: item.description || "",
          category: categoryId,
          categoryName: categoryNames?.get(categoryId) ?? "",
          author: (item.space_name || item.author?.display_name || "").trim(),
          official: item.is_official === true,
          tags: Array.isArray(item.tags) ? item.tags.filter((tag) => typeof tag === "string") : [],
          installs: typeof installs === "string" || typeof installs === "number" ? String(installs) : null,
          copies: typeof copies === "string" || typeof copies === "number" ? String(copies) : null,
          version: typeof item.version === "string" || typeof item.version === "number" ? String(item.version) : "",
          hasCover: typeof item.cover_url === "string" && item.cover_url.length > 0,
          enabled: item.enabled !== false,
          accent: accentAt(index)
        };
      }
      const TEMPLATE_CATALOG_CACHE_KEY = "tiana.templateCatalogCache.v2";
      const TEMPLATE_CATALOG_CACHE_TTL_MS = 24 * 60 * 6e4;
      function readTemplateCatalogCache() {
        try {
          const raw = window.localStorage.getItem(TEMPLATE_CATALOG_CACHE_KEY);
          if (!raw) return null;
          const value = JSON.parse(raw);
          if (!value || !Array.isArray(value.items) || !Array.isArray(value.categories)) return null;
          if (typeof value.savedAt !== "number" || value.savedAt + TEMPLATE_CATALOG_CACHE_TTL_MS <= Date.now()) {
            window.localStorage.removeItem(TEMPLATE_CATALOG_CACHE_KEY);
            return null;
          }
          return value;
        } catch {
          return null;
        }
      }
      function writeTemplateCatalogCache(payload) {
        try {
          window.localStorage.setItem(TEMPLATE_CATALOG_CACHE_KEY, JSON.stringify({
            items: Array.isArray(payload.items) ? payload.items : [],
            categories: Array.isArray(payload.categories) ? payload.categories : [],
            nextCursor: typeof payload.nextCursor === "string" ? payload.nextCursor : null,
            origin: typeof payload.origin === "string" ? payload.origin : null,
            savedAt: Date.now()
          }));
        } catch {
        }
      }
      function templatesDataFromCache(cache) {
        if (cache === null) return null;
        const categories = cache.categories;
        const categoryNames = new Map(categories.map((item) => [String(item.id), item.name]));
        return {
          loading: false,
          loadingMore: false,
          page: 1,
          items: cache.items.map((item, index) => mapTemplate(item, index, categoryNames)),
          categories,
          nextCursor: typeof cache.nextCursor === "string" ? cache.nextCursor : null,
          origin: typeof cache.origin === "string" ? cache.origin : null,
          error: null,
          moreError: null
        };
      }
      const localizedTianaRoutes = /* @__PURE__ */ new Set([
        "/api/tiana/templates/clone",
        "/api/tiana/workspaces/prepare",
        "/api/tiana/workspaces/session"
      ]);
      async function tianaFetch(path, options = {}) {
        const url = new URL(path, location.href);
        if (localizedTianaRoutes.has(url.pathname) && !url.searchParams.has("lang")) {
          url.searchParams.set("lang", getActiveLocale());
        }
        const response = await fetch(url.pathname + url.search, { ...options, cache: "no-store" });
        const text = await response.text();
        let payload = null;
        if (text.length > 0) {
          try {
            payload = JSON.parse(text);
          } catch {
            payload = null;
          }
        }
        if (!response.ok) {
          const message = payload?.error?.message ?? `Tiana request failed (${response.status}).`;
          throw Object.assign(new Error(message), { status: response.status, payload });
        }
        return payload ?? {};
      }
      function openAuthWindow(url) {
        try {
          if (typeof window === "undefined") return null;
          const popup = window.open(url, "tiana-auth", "popup=yes,width=520,height=720");
          if (popup) {
            try {
              popup.opener = null;
            } catch {
            }
          }
          return popup ?? null;
        } catch {
          return null;
        }
      }
      function openPreviewWindow(url) {
        try {
          if (typeof window === "undefined") return null;
          const popup = window.open(url, "_blank");
          if (popup) {
            try {
              popup.opener = null;
            } catch {
            }
          }
          return popup ?? null;
        } catch {
          return null;
        }
      }
      function closeAuthWindow(popup) {
        try {
          if (popup && !popup.closed) popup.close();
        } catch {
        }
      }
      function selectText(element) {
        try {
          const range = document.createRange();
          range.selectNodeContents(element);
          const selection = window.getSelection();
          if (!selection) return;
          selection.removeAllRanges();
          selection.addRange(range);
        } catch {
        }
      }
      function Icon({ name, size = 18 }) {
        const common = {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.7,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": true,
          style: { display: "block", flex: "none" }
        };
        switch (name) {
          case "search":
            return h("svg", common, h("circle", { cx: 11, cy: 11, r: 7 }), h("path", { d: "m20 20-3.5-3.5" }));
          case "plus":
            return h("svg", common, h("path", { d: "M12 5v14M5 12h14" }));
          case "lock":
            return h("svg", common, h("rect", { x: 5, y: 10, width: 14, height: 10, rx: 2 }), h("path", { d: "M8 10V7a4 4 0 0 1 8 0v3" }));
          case "users":
            return h("svg", common, h("circle", { cx: 9, cy: 8, r: 3 }), h("path", { d: "M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.8M17.5 20a5.5 5.5 0 0 0-2.5-4.6" }));
          case "building":
            return h("svg", common, h("path", { d: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M8 7h4M8 11h4M8 15h4M8 19h4" }));
          case "grid":
            return h("svg", common, h("rect", { x: 4, y: 4, width: 6, height: 6, rx: 1 }), h("rect", { x: 14, y: 4, width: 6, height: 6, rx: 1 }), h("rect", { x: 4, y: 14, width: 6, height: 6, rx: 1 }), h("rect", { x: 14, y: 14, width: 6, height: 6, rx: 1 }));
          case "list":
            return h("svg", common, h("path", { d: "M8 6h12M8 12h12M8 18h12" }), h("path", { d: "M4 6h.01M4 12h.01M4 18h.01" }));
          case "globe":
            return h("svg", common, h("circle", { cx: 12, cy: 12, r: 8.5 }), h("path", { d: "M3.5 12h17M12 3.5c2.2 2.3 3.3 5.1 3.3 8.5S14.2 18.2 12 20.5C9.8 18.2 8.7 15.4 8.7 12S9.8 5.8 12 3.5Z" }));
          case "layout":
            return h("svg", common, h("rect", { x: 4, y: 4, width: 16, height: 16, rx: 2 }), h("path", { d: "M4 9h16M9 9v11" }));
          case "x":
            return h("svg", common, h("path", { d: "m6 6 12 12M18 6 6 18" }));
          case "spark":
            return h("svg", common, h("path", { d: "m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" }));
          case "arrow":
            return h("svg", common, h("path", { d: "M5 12h14M13 6l6 6-6 6" }));
          case "external":
            return h("svg", common, h("path", { d: "M14 4h6v6M20 4l-9 9M20 14v6H4V4h6" }));
          case "settings":
            return h("svg", common, h("circle", { cx: 12, cy: 12, r: 3 }), h("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21h-2.8v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-2-2 .1-.1A1.7 1.7 0 0 0 7.4 15a1.7 1.7 0 0 0-1.6-1H5.6v-2.8h.2a1.7 1.7 0 0 0 1.6-1A1.7 1.7 0 0 0 7.1 8.3L7 8.2l2-2 .1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5h2.8v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.8h-.2a1.7 1.7 0 0 0-1.6 1Z" }));
          case "trash":
            return h("svg", common, h("path", { d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" }));
          case "refresh":
            return h("svg", common, h("path", { d: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" }));
          case "chevron":
            return h("svg", common, h("path", { d: "m6 9 6 6 6-6" }));
          case "check":
            return h("svg", common, h("path", { d: "m5 12 4 4L19 6" }));
          case "stop":
            return h("svg", common, h("rect", { x: 5, y: 5, width: 14, height: 14, rx: 2 }));
          case "download":
            return h("svg", common, h("path", { d: "M12 3v12M7 10l5 5 5-5M4 21h16" }));
          default:
            return null;
        }
      }
      function ApiImage({ url, className, fallback }) {
        const placeholder = React.useRef(null);
        const [image, setImage] = React.useState(null);
        React.useEffect(() => {
          if (url === null) return void 0;
          const controller = new AbortController();
          let objectUrl = null;
          function release() {
            controller.abort();
            if (objectUrl !== null) {
              URL.revokeObjectURL(objectUrl);
              objectUrl = null;
            }
          }
          async function load() {
            try {
              const response = await fetch(url, { signal: controller.signal });
              if (!response.ok) return;
              const blob = await response.blob();
              const rasterImage = /^image\/(?:png|jpeg|webp|avif|gif|bmp|x-icon|vnd\.microsoft\.icon)(?:;|$)/i.test(blob.type);
              if (controller.signal.aborted || !rasterImage) return;
              objectUrl = URL.createObjectURL(blob);
              setImage({ src: objectUrl, release });
            } catch {
            }
          }
          const observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting) || controller.signal.aborted) return;
            observer.disconnect();
            void load();
          }, { rootMargin: "200px" });
          observer.observe(placeholder.current);
          return () => {
            observer.disconnect();
            release();
          };
        }, [url]);
        if (image === null) return React.cloneElement(fallback, { ref: placeholder });
        return h("img", {
          className,
          src: image.src,
          alt: "",
          decoding: "async",
          onError: () => {
            image.release();
            setImage(null);
          }
        });
      }
      function SiteThumb({ site, large = false }) {
        const accent = ACCENTS[site.accent] ?? ACCENTS.teal;
        const initial = typeof site.title === "string" && site.title.trim() !== "" ? site.title.trim().slice(0, 1) : "T";
        const url = site.id ? `/api/tiana/site-icon?id=${encodeURIComponent(site.id)}` : null;
        return h(
          "div",
          { className: `tiana-thumb${large ? " tiana-thumb-large" : ""}`, "aria-hidden": true },
          h(ApiImage, {
            key: url,
            url,
            className: "tiana-site-image",
            fallback: h("span", { className: "tiana-site-initial", style: { background: accent.bg } }, initial)
          })
        );
      }
      function TemplateAuthor({ template, t }) {
        if (!template.author && !template.official) return null;
        return h(
          "div",
          { className: "tiana-template-author" },
          h(Icon, { name: "building", size: 13 }),
          template.author ? h("span", { className: "tiana-template-author-label" }, t("templates.author")) : null,
          template.author ? h("span", { className: "tiana-template-author-name", title: template.author }, template.author) : null,
          template.official ? h(
            "span",
            {
              className: "tiana-template-official",
              role: "img",
              "aria-label": t("templates.official"),
              title: t("templates.official")
            },
            "✓"
          ) : null
        );
      }
      function TemplateCover({ template, t, onOpen }) {
        const accent = ACCENTS[template.accent] ?? ACCENTS.teal;
        const params = new URLSearchParams({ name: template.id });
        if (template.version) params.set("v", template.version);
        const url = template.hasCover ? `/api/tiana/template-cover?${params}` : null;
        return h(
          "button",
          {
            type: "button",
            className: "tiana-template-cover",
            onClick: onOpen,
            "aria-label": `${t("templates.preview")} ${template.title}`
          },
          h(ApiImage, {
            key: url,
            url,
            className: "tiana-template-cover-img",
            fallback: h(
              "div",
              {
                className: "tiana-template-cover-fallback",
                style: { background: accent.bg },
                role: "img",
                "aria-label": t("templates.noCover")
              },
              h("span", { className: "tiana-template-mark" }, template.title.slice(0, 1))
            )
          }),
          template.categoryName ? h("span", { className: "tiana-template-cover-badge" }, template.categoryName) : null
        );
      }
      function SearchBox({ value, onChange, placeholder, disabled = false }) {
        return h(
          "label",
          { className: `tiana-search${disabled ? " is-disabled" : ""}` },
          h(Icon, { name: "search", size: 16 }),
          h("input", {
            type: "search",
            value,
            placeholder,
            disabled,
            "aria-label": placeholder,
            onChange: (event) => onChange(event.target.value)
          })
        );
      }
      function NavItem({ active, icon, label, onClick }) {
        return h(
          "button",
          {
            type: "button",
            className: `tiana-nav-item${active ? " is-active" : ""}`,
            onClick,
            "aria-current": active ? "page" : void 0
          },
          h(Icon, { name: icon, size: 18 }),
          h("span", null, label)
        );
      }
      function TabButton({ active, label, onClick }) {
        return h(
          "button",
          {
            type: "button",
            className: `tiana-tab${active ? " is-active" : ""}`,
            onClick,
            "aria-pressed": active
          },
          label
        );
      }
      function Notice({ text, onClose, t }) {
        return h(
          "div",
          { className: "tiana-notice", role: "status", "aria-live": "polite" },
          h("div", null, text),
          h(
            "button",
            { type: "button", onClick: onClose, "aria-label": t("common.close"), title: t("common.close") },
            h(Icon, { name: "x", size: 15 })
          )
        );
      }
      function EmptyState({ title, hint }) {
        return h(
          "div",
          { className: "tiana-empty" },
          h("div", { className: "tiana-empty-icon" }, h(Icon, { name: "search", size: 18 })),
          h("div", { className: "tiana-empty-title" }, title),
          h("div", { className: "tiana-empty-hint" }, hint)
        );
      }
      function Spinner() {
        return h("span", { className: "tiana-spinner", role: "status", "aria-label": "loading" });
      }
      function StateView({ title, message, retryLabel, onRetry }) {
        return h(
          "div",
          { className: "tiana-state" },
          h("div", { className: "tiana-empty-icon" }, h(Icon, { name: "spark", size: 18 })),
          h("div", { className: "tiana-state-title" }, title),
          message === void 0 || message === null ? null : h("div", { className: "tiana-state-body" }, message),
          retryLabel === void 0 ? null : h(
            "button",
            { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: onRetry },
            retryLabel
          )
        );
      }
      function authErrorText(t, error) {
        switch (error?.code) {
          case "AUTH_EXPIRED":
            return t("auth.expired");
          case "AUTH_REQUIRED":
            return t("auth.required");
          case "AUTH_DENIED":
            return t("auth.denied");
          case "CLI_MISSING":
            return t("auth.cliMissing");
          case "NO_PENDING_AUTH":
            return t("auth.required");
          default:
            return error?.message || t("auth.error");
        }
      }
      function AuthGate({ t, auth, login, onStartLogin, onOpenLogin, onCopyLogin, onCancelLogin, onRetryStatus, reason, onDismiss }) {
        const loginError = login?.error ?? null;
        const cancel = onCancelLogin === void 0 ? null : h(
          "button",
          { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: onCancelLogin },
          t("auth.cancel")
        );
        const close = onDismiss === void 0 ? null : h(
          "button",
          {
            type: "button",
            className: "tiana-auth-close",
            onClick: onDismiss,
            "aria-label": t("common.close"),
            title: t("common.close")
          },
          h(Icon, { name: "x", size: 15 })
        );
        if (auth.phase === "checking" || auth.phase === "starting" || login?.loading === true) {
          return h(
            "div",
            { className: "tiana-auth-card" },
            close,
            h("div", { className: "tiana-auth-icon" }, h(Icon, { name: "spark", size: 22 })),
            h("h2", { className: "tiana-auth-title" }, auth.phase === "checking" ? t("auth.checking") : t("auth.starting")),
            h(Spinner, null),
            auth.phase === "checking" ? null : cancel
          );
        }
        if (auth.phase === "error") {
          const error = auth.error ?? { message: t("auth.error") };
          return h(
            "div",
            { className: "tiana-auth-card" },
            close,
            h("div", { className: "tiana-auth-icon" }, h(Icon, { name: "lock", size: 22 })),
            h("h2", { className: "tiana-auth-title" }, t("auth.error")),
            h("p", { className: "tiana-auth-body" }, authErrorText(t, error)),
            h("p", { className: "tiana-auth-note" }, t("auth.loginNote")),
            h(
              "div",
              { className: "tiana-auth-actions" },
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-primary", onClick: onStartLogin },
                t("auth.login")
              ),
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: onRetryStatus },
                t("auth.retry")
              )
            )
          );
        }
        if (auth.phase === "pending" || login?.verificationUri && auth.phase !== "authenticated") {
          return h(
            "div",
            { className: "tiana-auth-card" },
            close,
            h("div", { className: "tiana-auth-icon" }, h(Icon, { name: "spark", size: 22 })),
            h("h2", { className: "tiana-auth-title" }, t("auth.pendingTitle")),
            h("p", { className: "tiana-auth-body" }, t("auth.pendingBody")),
            login?.openFailed === true ? h("div", { className: "tiana-auth-warn" }, t("auth.openFailed")) : h("p", { className: "tiana-auth-note" }, t("auth.openHint")),
            login?.verificationUri ? h(
              "div",
              { className: "tiana-auth-link" },
              h(
                "code",
                {
                  title: t("auth.manualCopy"),
                  onClick: (event) => selectText(event.currentTarget)
                },
                login.verificationUri
              )
            ) : null,
            h(
              "div",
              { className: "tiana-auth-actions" },
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-primary", onClick: onOpenLogin, disabled: !login?.verificationUri },
                t("auth.open")
              ),
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: onCopyLogin, disabled: !login?.verificationUri },
                login?.copied ? t("auth.copied") : t("auth.copy")
              ),
              cancel
            ),
            loginError === null ? h("div", { className: "tiana-auth-waiting" }, h(Spinner, null), h("span", null, t("auth.waiting"))) : h("div", { className: "tiana-auth-error" }, authErrorText(t, loginError)),
            loginError === null ? null : h(
              "button",
              { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: onStartLogin },
              t("auth.restart")
            )
          );
        }
        return h(
          "div",
          { className: "tiana-auth-card" },
          close,
          h("div", { className: "tiana-auth-icon" }, h(Icon, { name: "spark", size: 22 })),
          h("h2", { className: "tiana-auth-title" }, t("auth.title")),
          h("p", { className: "tiana-auth-body" }, reason ?? t("auth.body")),
          loginError === null ? null : h("div", { className: "tiana-auth-error" }, authErrorText(t, loginError)),
          h(
            "button",
            { type: "button", className: "tiana-btn tiana-btn-primary", onClick: onStartLogin },
            t("auth.login")
          ),
          h("p", { className: "tiana-auth-note" }, t("auth.note"))
        );
      }
      function SpacePicker({ t, spaces, currentSpaceId, loading, switching, onSwitch }) {
        const [open, setOpen] = React.useState(false);
        const rootRef = React.useRef(null);
        const current = spaces.find((space) => space.tenantId === currentSpaceId) ?? null;
        React.useEffect(() => {
          if (!open) return void 0;
          const onPointerDown = (event) => {
            if (!rootRef.current?.contains(event.target)) setOpen(false);
          };
          const onKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false);
          };
          document.addEventListener("pointerdown", onPointerDown);
          document.addEventListener("keydown", onKeyDown);
          return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
          };
        }, [open]);
        const choose = (space) => {
          setOpen(false);
          if (space.tenantId !== currentSpaceId) onSwitch(space.tenantId);
        };
        return h(
          "div",
          { ref: rootRef, className: "tiana-space-picker" },
          h(
            "button",
            {
              type: "button",
              className: "tiana-space-trigger",
              onClick: () => setOpen((value) => !value),
              disabled: loading || switching !== null || spaces.length === 0,
              "aria-haspopup": "listbox",
              "aria-expanded": open,
              "aria-label": t("space.open"),
              title: current?.displayName ?? t("space.open")
            },
            h(
              "span",
              { className: "tiana-space-trigger-name" },
              loading ? t("space.loading") : current?.displayName ?? t("space.none")
            ),
            switching !== null ? h(Spinner, null) : h(Icon, { name: "chevron", size: 13 })
          ),
          open ? h(
            "div",
            { className: "tiana-space-menu", role: "listbox", "aria-label": t("space.open") },
            spaces.map((space) => h(
              "button",
              {
                key: space.tenantId,
                type: "button",
                role: "option",
                "aria-selected": space.tenantId === currentSpaceId,
                className: `tiana-space-option${space.tenantId === currentSpaceId ? " is-current" : ""}`,
                onClick: () => choose(space)
              },
              h("span", { className: "tiana-space-option-name" }, space.displayName),
              space.isDefault ? h("span", { className: "tiana-space-option-meta" }, "default") : null,
              space.tenantId === currentSpaceId ? h(Icon, { name: "check", size: 13 }) : null
            ))
          ) : null
        );
      }
      const REGISTRY_FORBIDDEN_CHARS = /[&|<>^%!"'`$;()\\\r\n\t\s]/;
      function validateCustomRegistryInput(raw) {
        const trimmed = typeof raw === "string" ? raw.trim() : "";
        if (trimmed === "") return { ok: true, registry: void 0 };
        if (trimmed.length > 256 || REGISTRY_FORBIDDEN_CHARS.test(trimmed)) {
          return { ok: false };
        }
        if (trimmed.includes("?") || trimmed.includes("#")) {
          return { ok: false };
        }
        let url;
        try {
          url = new URL(trimmed);
        } catch {
          return { ok: false };
        }
        if (url.protocol !== "http:" && url.protocol !== "https:") return { ok: false };
        if (url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "") {
          return { ok: false };
        }
        if (!url.hostname) return { ok: false };
        const cleanPath = url.pathname.replace(/\/+$/, "");
        return { ok: true, registry: cleanPath ? `${url.origin}${cleanPath}` : url.origin };
      }
      function formatBootstrapDetail(t, step) {
        if (!step?.detail) return null;
        if (step.status === "error") return step.detail;
        if (step.detail === "missing") return t("bootstrap.detail.missing");
        if (step.detail === "china-mirror") return t("bootstrap.detail.mirror");
        if (step.detail.startsWith("custom:")) {
          return `${t("bootstrap.detail.custom")} ${step.detail.slice("custom:".length)}`;
        }
        if (/^\d+\.\d+\.\d+/.test(step.detail)) return `${t("bootstrap.detail.version")} ${step.detail}`;
        return step.detail;
      }
      function BootstrapOverlay({ t, state, retrying, onRetry }) {
        const isBlocking = Boolean(state && state.blocking === true);
        const isError = isBlocking && state.phase === "error";
        const [registryInput, setRegistryInput] = React.useState(() => state?.customRegistry || "");
        const [registryError, setRegistryError] = React.useState(null);
        const wasErrorRef = React.useRef(isError);
        React.useEffect(() => {
          if (isError && !wasErrorRef.current) {
            setRegistryInput(state?.customRegistry || "");
            setRegistryError(null);
          }
          wasErrorRef.current = isError;
        }, [isError, state?.customRegistry]);
        if (!isBlocking) return null;
        const steps = Array.isArray(state.steps) && state.steps.length > 0 ? state.steps : [
          { id: "check_cli", status: "pending", detail: null },
          { id: "install_cli", status: "pending", detail: null },
          { id: "install_skills", status: "pending", detail: null }
        ];
        const handleRetrySubmit = (event) => {
          event.preventDefault();
          if (retrying) return;
          const parsed = validateCustomRegistryInput(registryInput);
          if (!parsed.ok) {
            setRegistryError(t("bootstrap.registryInvalid"));
            return;
          }
          setRegistryError(null);
          onRetry(parsed.registry);
        };
        return h(
          "div",
          {
            className: "tiana-bootstrap-mask",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "tiana-bootstrap-title"
          },
          h(
            "div",
            { className: "tiana-bootstrap-card" },
            h(
              "div",
              { className: "tiana-bootstrap-head" },
              h("div", { className: `tiana-bootstrap-icon${isError ? " is-error" : ""}` }, h(Icon, { name: "spark", size: 20 })),
              h(
                "div",
                { className: "tiana-bootstrap-heading" },
                h("h2", { id: "tiana-bootstrap-title", className: "tiana-bootstrap-title" }, isError ? t("bootstrap.errorTitle") : t("bootstrap.title")),
                h("p", { className: "tiana-bootstrap-subtitle" }, t("bootstrap.subtitle"))
              )
            ),
            h(
              "ol",
              { className: "tiana-bootstrap-steps" },
              steps.map((step) => {
                const status = step.status || "pending";
                const detailText = formatBootstrapDetail(t, step);
                const showDetail = detailText && (status !== "error" || step.detail !== state.error);
                return h(
                  "li",
                  { key: step.id, className: `tiana-bootstrap-step is-${status}` },
                  h(
                    "span",
                    { className: `tiana-bootstrap-indicator is-${status}`, "aria-hidden": true },
                    status === "running" ? h(Spinner) : status === "done" ? h(Icon, { name: "check", size: 13 }) : status === "error" ? h(Icon, { name: "x", size: 13 }) : h("span", { className: "tiana-bootstrap-dot" })
                  ),
                  h(
                    "div",
                    { className: "tiana-bootstrap-step-body" },
                    h(
                      "div",
                      { className: "tiana-bootstrap-step-row" },
                      h("span", { className: "tiana-bootstrap-step-name" }, t(`bootstrap.step.${step.id}`)),
                      h("span", { className: `tiana-bootstrap-badge is-${status}` }, t(`bootstrap.status.${status}`))
                    ),
                    showDetail ? h("div", { className: "tiana-bootstrap-step-detail" }, detailText) : null
                  )
                );
              })
            ),
            isError ? h(
              "div",
              { className: "tiana-bootstrap-error-box", role: "alert" },
              h("div", { className: "tiana-bootstrap-error-text" }, state.error || t("bootstrap.errorTitle")),
              h(
                "form",
                {
                  className: "tiana-bootstrap-registry-field",
                  onSubmit: handleRetrySubmit,
                  noValidate: true
                },
                h(
                  "label",
                  {
                    htmlFor: "tiana-bootstrap-registry",
                    className: "tiana-bootstrap-registry-label"
                  },
                  t("bootstrap.registryLabel")
                ),
                h("input", {
                  id: "tiana-bootstrap-registry",
                  type: "url",
                  className: "tiana-bootstrap-input",
                  value: registryInput,
                  placeholder: t("bootstrap.registryPlaceholder"),
                  disabled: retrying,
                  autoComplete: "off",
                  spellCheck: false,
                  "aria-invalid": registryError ? "true" : void 0,
                  "aria-describedby": registryError ? "tiana-bootstrap-registry-error" : "tiana-bootstrap-registry-hint",
                  onChange: (event) => {
                    setRegistryInput(event.target.value);
                    if (registryError) setRegistryError(null);
                  }
                }),
                registryError ? h(
                  "div",
                  {
                    id: "tiana-bootstrap-registry-error",
                    className: "tiana-bootstrap-field-error",
                    "aria-live": "polite"
                  },
                  registryError
                ) : h(
                  "div",
                  {
                    id: "tiana-bootstrap-registry-hint",
                    className: "tiana-bootstrap-hint"
                  },
                  t("bootstrap.registryHint")
                ),
                h(
                  "div",
                  { className: "tiana-bootstrap-actions" },
                  h(
                    "button",
                    {
                      type: "submit",
                      className: "tiana-btn tiana-btn-primary tiana-bootstrap-retry",
                      disabled: retrying
                    },
                    retrying ? t("bootstrap.retrying") : t("bootstrap.retry")
                  )
                )
              )
            ) : null
          )
        );
      }
      function AccountBadge({
        t,
        auth,
        loginError,
        onLogout,
        onLogin,
        onCancelLogin,
        spaces,
        currentSpaceId,
        spacesLoading,
        switchingSpace,
        spaceError,
        onSwitchSpace,
        settingsUrl
      }) {
        const connected = auth.phase === "authenticated";
        const loginBusy = auth.phase === "checking" || auth.phase === "starting";
        const loginLabel = auth.phase === "checking" ? t("auth.checking") : auth.phase === "starting" ? t("auth.starting") : auth.phase === "pending" ? t("auth.pendingShort") : t("auth.login");
        return h(
          "div",
          { className: `tiana-account${connected && spaces.length > 1 ? " has-spaces" : ""}` },
          connected ? h(
            "div",
            { className: "tiana-account-head" },
            h("span", { className: "tiana-account-dot is-on" }),
            h("span", { className: "tiana-account-label" }, t("auth.connected")),
            h(
              "button",
              { type: "button", className: "tiana-account-action", onClick: onLogout, disabled: switchingSpace !== null },
              t("auth.logout")
            )
          ) : auth.phase === "starting" || auth.phase === "pending" ? h(
            "div",
            { className: "tiana-account-head" },
            h(
              "button",
              { type: "button", className: "tiana-account-login", onClick: onLogin, disabled: loginBusy },
              loginLabel
            ),
            h(
              "button",
              { type: "button", className: "tiana-account-action", onClick: onCancelLogin },
              t("auth.cancel")
            )
          ) : h(
            "button",
            { type: "button", className: "tiana-account-login", onClick: onLogin, disabled: loginBusy },
            loginLabel
          ),
          !connected && loginError ? h("p", { className: "tiana-account-error", role: "alert" }, authErrorText(t, loginError)) : null,
          connected && spaces.length > 1 ? h(
            "div",
            { className: "tiana-space-row" },
            h("span", { className: "tiana-space-label" }, t("space.label")),
            h(SpacePicker, {
              t,
              spaces,
              currentSpaceId,
              loading: spacesLoading,
              switching: switchingSpace,
              onSwitch: onSwitchSpace
            })
          ) : null,
          spaceError ? h("p", { className: "tiana-space-error", role: "alert" }, spaceError.message) : null,
          connected && typeof settingsUrl === "string" && settingsUrl.length > 0 ? h(
            "a",
            {
              className: "tiana-account-settings",
              href: settingsUrl,
              target: "_blank",
              rel: "noopener noreferrer"
            },
            h(Icon, { name: "settings", size: 13 }),
            h("span", null, t("account.settings"))
          ) : null
        );
      }
      function SiteActions({ site, t, onDelete }) {
        return h(
          React.Fragment,
          null,
          site.endpoint ? h(
            "a",
            {
              className: "tiana-icon-btn",
              href: site.endpoint,
              target: "_blank",
              rel: "noopener noreferrer",
              title: t("sites.open"),
              "aria-label": t("sites.open")
            },
            h(Icon, { name: "external", size: 15 })
          ) : h(
            "button",
            { type: "button", className: "tiana-icon-btn", disabled: true, title: t("sites.open"), "aria-label": t("sites.open") },
            h(Icon, { name: "external", size: 15 })
          ),
          site.consoleUrl ? h(
            "a",
            {
              className: "tiana-icon-btn",
              href: site.consoleUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              title: t("sites.manage"),
              "aria-label": t("sites.manage")
            },
            h(Icon, { name: "settings", size: 15 })
          ) : h(
            "button",
            { type: "button", className: "tiana-icon-btn", disabled: true, title: t("sites.manage"), "aria-label": t("sites.manage") },
            h(Icon, { name: "settings", size: 15 })
          ),
          h(
            "button",
            {
              type: "button",
              className: "tiana-icon-btn is-danger",
              onClick: () => onDelete(site),
              title: t("sites.delete"),
              "aria-label": t("sites.delete")
            },
            h(Icon, { name: "x", size: 15 })
          )
        );
      }
      function SiteRow({ site, t, onDelete }) {
        const content = h(
          React.Fragment,
          null,
          h(SiteThumb, { site }),
          h(
            "div",
            { className: "tiana-site-info" },
            h("div", { className: "tiana-site-title", title: site.title }, site.title),
            h(
              "div",
              { className: "tiana-site-date" },
              formatDate(site.updatedAt),
              site.enabled === false ? ` · ${t("sites.disabled")}` : null,
              site.owner ? ` · ${site.owner}` : null
            )
          )
        );
        return h(
          "div",
          { className: "tiana-site-row", role: "row" },
          h(
            "div",
            { className: "tiana-site-main", role: "cell" },
            site.endpoint ? h(
              "a",
              {
                className: "tiana-site-open",
                href: site.endpoint,
                target: "_blank",
                rel: "noopener noreferrer"
              },
              content
            ) : h("div", { className: "tiana-site-open" }, content)
          ),
          h(
            "div",
            { className: "tiana-site-share", role: "cell" },
            h(Icon, { name: site.source === "shared" ? "users" : "lock", size: 15 }),
            h("span", null, site.source === "shared" ? t("sites.shared") : t("sites.owned"))
          ),
          h(
            "div",
            { className: "tiana-site-actions", role: "cell", "aria-label": t("sites.actions") },
            h(SiteActions, { site, t, onDelete })
          )
        );
      }
      function SiteCard({ site, t, onDelete }) {
        const content = h(
          React.Fragment,
          null,
          h(SiteThumb, { site, large: true }),
          h(
            "div",
            { className: "tiana-site-card-meta" },
            h(
              "div",
              null,
              h("div", { className: "tiana-site-card-title", title: site.title }, site.title),
              h(
                "div",
                { className: "tiana-site-card-date" },
                formatDate(site.updatedAt),
                site.enabled === false ? ` · ${t("sites.disabled")}` : null
              )
            ),
            h(
              "div",
              { className: "tiana-site-card-share" },
              h(Icon, { name: site.source === "shared" ? "users" : "lock", size: 13 }),
              h("span", null, site.source === "shared" ? t("sites.shared") : t("sites.owned"))
            )
          )
        );
        return h(
          "article",
          { className: "tiana-site-card" },
          site.endpoint ? h(
            "a",
            {
              className: "tiana-site-card-open",
              href: site.endpoint,
              target: "_blank",
              rel: "noopener noreferrer"
            },
            content
          ) : h("div", { className: "tiana-site-card-open" }, content),
          h(
            "div",
            { className: "tiana-site-card-actions", "aria-label": t("sites.actions") },
            h(SiteActions, { site, t, onDelete })
          )
        );
      }
      function TemplateCard({ template, t, onPreview, onInstall }) {
        return h(
          "article",
          { className: "tiana-template-card" },
          h(TemplateCover, { template, t, onOpen: onPreview }),
          h(
            "div",
            { className: "tiana-template-body" },
            h("h3", { className: "tiana-template-title", title: template.title }, template.title),
            h("p", { className: "tiana-template-desc" }, template.description),
            h(TemplateAuthor, { template, t }),
            template.tags.length > 0 ? h(
              "div",
              { className: "tiana-template-tags" },
              template.tags.slice(0, 3).map((tag) => h(
                "span",
                { key: tag, className: "tiana-template-tag" },
                tag
              ))
            ) : null,
            h(
              "div",
              { className: "tiana-template-meta" },
              h(
                "span",
                { className: "tiana-template-installs" },
                template.installs === null ? null : `${template.installs} ${t("templates.installs")}`,
                template.installs !== null && template.copies !== null ? " · " : null,
                template.copies === null ? null : `${template.copies} ${t("templates.copies")}`
              ),
              h(
                "div",
                { className: "tiana-template-actions" },
                h(
                  "button",
                  { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: onPreview },
                  t("templates.preview")
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "tiana-btn tiana-btn-primary tiana-btn-small",
                    onClick: onInstall,
                    disabled: !template.enabled
                  },
                  t("templates.install")
                )
              )
            )
          )
        );
      }
      const PREVIEW_SRCDOC_CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";
      function withPreviewCsp(html) {
        if (typeof DOMParser === "function") {
          const doc = new DOMParser().parseFromString(html, "text/html");
          const meta = doc.createElement("meta");
          meta.setAttribute("http-equiv", "Content-Security-Policy");
          meta.setAttribute("content", PREVIEW_SRCDOC_CSP);
          if (doc.head) {
            doc.head.prepend(meta);
          } else if (doc.documentElement) {
            const head = doc.createElement("head");
            head.append(meta);
            doc.documentElement.prepend(head);
          }
          return `<!doctype html>${doc.documentElement.outerHTML}`;
        }
        return `<!doctype html><head><meta http-equiv="Content-Security-Policy" content="${PREVIEW_SRCDOC_CSP}"></head>${html}`;
      }
      function isRemoteTransport() {
        return typeof globalThis !== "undefined" && typeof globalThis.__DSH_TRANSPORT__ === "object" && globalThis.__DSH_TRANSPORT__ !== null;
      }
      function TemplateDetailDialog({ t, template, loading, error, onClose, onRetry, onInstall, prompt }) {
        const title = template?.title || t("templates.detail");
        const [copied, setCopied] = React.useState(false);
        const [copyFailed, setCopyFailed] = React.useState(false);
        const copyPrompt = async () => {
          if (!prompt) return;
          try {
            await navigator.clipboard.writeText(prompt);
            setCopied(true);
            setCopyFailed(false);
            setTimeout(() => setCopied(false), 2e3);
          } catch {
            setCopyFailed(true);
          }
        };
        const previewUrl = React.useMemo(() => {
          if (!template || !template.enabled) return null;
          const params = new URLSearchParams();
          params.set("name", template.id);
          if (template.version) params.set("v", template.version);
          return `/api/tiana/template-preview?${params.toString()}`;
        }, [template?.id, template?.version, template?.enabled]);
        const remotePreview = isRemoteTransport();
        const [previewState, setPreviewState] = React.useState({ status: "idle", html: "" });
        React.useEffect(() => {
          if (!previewUrl || !remotePreview) {
            setPreviewState({ status: "idle", html: "" });
            return void 0;
          }
          const controller = new AbortController();
          setPreviewState({ status: "loading", html: "" });
          fetch(previewUrl, {
            cache: "no-store",
            credentials: "same-origin",
            signal: controller.signal
          }).then(async (response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const html = await response.text();
            if (!controller.signal.aborted) {
              setPreviewState({ status: "ready", html: withPreviewCsp(html) });
            }
          }).catch((fetchError) => {
            if (controller.signal.aborted || fetchError?.name === "AbortError") return;
            setPreviewState({ status: "error", html: "" });
          });
          return () => controller.abort();
        }, [previewUrl, remotePreview]);
        return h(
          "div",
          {
            className: "tiana-dialog-backdrop",
            onMouseDown: (event) => {
              if (event.target === event.currentTarget) onClose();
            }
          },
          h(
            "div",
            {
              className: `tiana-dialog${template ? "" : " tiana-dialog-message"}`,
              role: "dialog",
              "aria-modal": "true",
              "aria-label": title,
              onMouseDown: (event) => event.stopPropagation()
            },
            h(
              "button",
              {
                type: "button",
                className: "tiana-dialog-close",
                onClick: onClose,
                "aria-label": t("common.close"),
                title: t("common.close")
              },
              h(Icon, { name: "x", size: 17 })
            ),
            template ? h(
              React.Fragment,
              null,
              h(
                "div",
                { className: "tiana-dialog-preview" },
                template.enabled ? !remotePreview ? h("iframe", {
                  className: "tiana-preview-frame",
                  src: previewUrl,
                  title: `${title} ${t("templates.preview")}`,
                  sandbox: "allow-scripts",
                  referrerPolicy: "no-referrer"
                }) : previewState.status === "ready" ? h(
                  React.Fragment,
                  null,
                  h("iframe", {
                    className: "tiana-preview-frame",
                    srcDoc: previewState.html,
                    title: `${title} ${t("templates.preview")}`,
                    sandbox: "allow-scripts",
                    referrerPolicy: "no-referrer"
                  }),
                  h("div", { className: "tiana-preview-remote-note", role: "status" }, t("templates.previewRemoteHint"))
                ) : previewState.status === "error" ? h(
                  "div",
                  { className: "tiana-state" },
                  h("div", { className: "tiana-empty-icon" }, h(Icon, { name: "spark", size: 18 })),
                  h("div", { className: "tiana-state-title" }, t("templates.previewUnavailable"))
                ) : h(
                  "div",
                  { className: "tiana-state" },
                  h(Spinner, null),
                  h("div", { className: "tiana-state-title" }, t("templates.loading"))
                ) : h(
                  "div",
                  { className: "tiana-state" },
                  h("div", { className: "tiana-empty-icon" }, h(Icon, { name: "spark", size: 18 })),
                  h("div", { className: "tiana-state-title" }, t("templates.previewUnavailable"))
                )
              ),
              h(
                "aside",
                { className: "tiana-dialog-info" },
                h("div", { className: "tiana-dialog-kicker" }, t("templates.detail")),
                h("h2", { className: "tiana-dialog-title" }, template.title),
                h(TemplateAuthor, { template, t }),
                h("p", { className: "tiana-dialog-desc" }, template.description),
                template.tags.length > 0 ? h(
                  "div",
                  { className: "tiana-template-tags" },
                  template.tags.map((tag) => h(
                    "span",
                    { key: tag, className: "tiana-template-tag" },
                    tag
                  ))
                ) : null,
                h(
                  "div",
                  { className: "tiana-dialog-counts" },
                  template.installs === null ? null : h(
                    "span",
                    null,
                    `${template.installs} ${t("templates.installs")}`
                  ),
                  template.installs !== null && template.copies !== null ? h("span", null, "·") : null,
                  template.copies === null ? null : h(
                    "span",
                    null,
                    `${template.copies} ${t("templates.copies")}`
                  )
                ),
                copied || copyFailed ? h(
                  "p",
                  { className: "tiana-auth-note", role: "status" },
                  copied ? t("templates.copiedPrompt") : t("templates.promptCopyFailed")
                ) : null,
                h(
                  "div",
                  { className: "tiana-dialog-actions" },
                  prompt ? h(
                    "button",
                    { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: copyPrompt },
                    copied ? t("templates.copiedPrompt") : t("templates.copyPrompt")
                  ) : null,
                  h(
                    "button",
                    {
                      type: "button",
                      className: "tiana-btn tiana-btn-primary",
                      onClick: onInstall,
                      disabled: !template.enabled
                    },
                    t("templates.install")
                  ),
                  h(
                    "button",
                    { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: onClose },
                    t("common.close")
                  )
                )
              )
            ) : h(
              "div",
              { className: "tiana-dialog-message-body" },
              loading ? h(
                React.Fragment,
                null,
                h(Spinner, null),
                h("div", { className: "tiana-state-title" }, t("templates.loading"))
              ) : h(StateView, {
                title: t("templates.loadError"),
                message: error?.message,
                retryLabel: t("templates.retry"),
                onRetry
              })
            )
          )
        );
      }
      function SandboxToggleSwitch({ t, capability, enabled, onChange, disabled = false }) {
        const supported = capability?.supported === true;
        const checking = capability === null || capability === void 0;
        const checked = supported && enabled;
        const isDisabled = disabled || checking || !supported;
        const reason = !supported && capability?.reason ? ` (${capability.reason})` : "";
        const title = checking ? t("local.sandbox.toggleHint") : supported ? `${t("local.sandbox.toggleHint")}${capability?.enforcement ? ` (${capability.enforcement})` : ""}` : `${t("local.sandbox.unsupported")}${reason}`;
        return h(
          "label",
          {
            className: `tiana-sandbox-switch${isDisabled ? " is-disabled" : ""}`,
            title
          },
          h("input", {
            type: "checkbox",
            role: "switch",
            className: "tiana-sandbox-switch-input",
            checked,
            disabled: isDisabled,
            "aria-checked": checked,
            onChange: (event) => {
              if (isDisabled) return;
              onChange(event.target.checked);
            }
          }),
          h("span", { className: "tiana-sandbox-switch-track", "aria-hidden": true }, h("span", { className: "tiana-sandbox-switch-thumb" })),
          h("span", { className: "tiana-sandbox-switch-label" }, t("local.sandbox.toggle")),
          !checking && !supported ? h("span", { className: "tiana-sandbox-switch-note" }, t("local.sandbox.unsupported")) : null
        );
      }
      function InstallChoiceDialog({ t, template, installUrl, onClose, onOpenSession, auth, authControls }) {
        const authenticated = auth.phase === "authenticated";
        const [directory, setDirectory] = React.useState("");
        const [cloning, setCloning] = React.useState(false);
        const [building, setBuilding] = React.useState(false);
        const [result, setResult] = React.useState(null);
        const [build, setBuild] = React.useState(null);
        const [previewUrl, setPreviewUrl] = React.useState(null);
        const [error, setError] = React.useState(null);
        const [existingLocal, setExistingLocal] = React.useState(null);
        const [sandboxCapability, setSandboxCapability] = React.useState(null);
        const [sandboxEnabled, setSandboxEnabled] = React.useState(() => readSandboxPreference());
        const [duplicateMode, setDuplicateMode] = React.useState("idle");
        const [folderName, setFolderName] = React.useState("");
        const [duplicateError, setDuplicateError] = React.useState(null);
        const pollRef = React.useRef(null);
        const aliveRef = React.useRef(true);
        const attemptsRef = React.useRef(0);
        const locked = cloning || building;
        const phaseLabels = {
          installing: "templates.phaseInstalling",
          building: "templates.phaseBuilding",
          database: "templates.phaseDatabase",
          starting: "templates.phaseStarting",
          ready: "templates.phaseReady",
          failed: "templates.phaseFailed",
          stopped: "templates.phaseStopped"
        };
        const phaseLabel = build && phaseLabels[build.phase] ? t(phaseLabels[build.phase]) : null;
        const dsh = build?.dshWorkspace ?? result?.workspace?.dshWorkspace ?? result?.dshWorkspace;
        const session = build?.dshSession ?? result?.workspace?.dshSession ?? result?.dshSession;
        const copyFolderBase = String(template.title || template.id).replace(/[\\/:*?"<>|]/g, "-").trim() || template.id;
        React.useEffect(() => () => {
          aliveRef.current = false;
          if (pollRef.current !== null) clearTimeout(pollRef.current);
        }, []);
        React.useEffect(() => {
          let cancelled = false;
          setExistingLocal(null);
          setDuplicateMode("idle");
          setDuplicateError(null);
          void tianaFetch("/api/tiana/workspaces").then((payload) => {
            if (cancelled) return;
            setSandboxCapability(payload.sandbox ?? { supported: false, enforcement: null, reason: null });
            const matches = Array.isArray(payload.items) ? payload.items.filter((item) => item.template === template.id) : [];
            setExistingLocal(matches);
            if (matches.length > 0) {
              const used = new Set(matches.map((item) => String(item.directory).split(/[\\/]/).pop()));
              let candidate = copyFolderBase;
              let index = 2;
              while (used.has(candidate)) {
                candidate = `${copyFolderBase}-${index}`;
                index += 1;
              }
              setFolderName(candidate);
            }
          }).catch(() => {
            if (!cancelled) setExistingLocal([]);
          });
          return () => {
            cancelled = true;
          };
        }, [copyFolderBase, template.id]);
        const openExisting = async (item) => {
          setDuplicateError(null);
          try {
            const payload = await tianaFetch(`/api/tiana/workspaces/session?id=${encodeURIComponent(item.id)}`, { method: "POST" });
            if (payload.error || !payload.session?.ready || typeof onOpenSession !== "function" || !onOpenSession(payload.session.sessionId)) {
              throw new Error(payload.error?.message || t("templates.duplicateOpenFailed"));
            }
            onClose?.();
          } catch (cause) {
            setDuplicateError(cause instanceof Error ? cause.message : String(cause));
          }
        };
        const poll = async (id) => {
          if (!aliveRef.current) return;
          try {
            const payload = await tianaFetch(
              `/api/tiana/workspaces/status?id=${encodeURIComponent(id)}`
            );
            if (!aliveRef.current) return;
            if (payload.error || !payload.workspace) {
              throw new Error(payload.error?.message || "Local workspace status is unavailable.");
            }
            const workspace = payload.workspace;
            setBuild(workspace);
            if (workspace.status === "ready") {
              setBuilding(false);
              setPreviewUrl(workspace.previewUrl ?? null);
              if (workspace.previewUrl === null) {
                setError(t("templates.previewStopped"));
              }
              return;
            }
            if (workspace.status === "failed") {
              setBuilding(false);
              setError(workspace.error || t("templates.cloneFailed"));
              return;
            }
            if (workspace.status === "stopped") {
              setBuilding(false);
              setError(t("templates.previewStopped"));
              return;
            }
            attemptsRef.current += 1;
            if (attemptsRef.current > 900) {
              setBuilding(false);
              setError(t("templates.cloneFailed"));
              return;
            }
            pollRef.current = setTimeout(() => void poll(id), 1e3);
          } catch (cause) {
            if (!aliveRef.current) return;
            setBuilding(false);
            setError(cause instanceof Error ? cause.message : String(cause));
          }
        };
        const beginPolling = (id) => {
          attemptsRef.current = 0;
          void poll(id);
        };
        const clone = async () => {
          if (!authenticated || locked) return;
          if (existingLocal === null) return;
          if (existingLocal.length > 0 && duplicateMode !== "new") {
            setDuplicateError(t("templates.localDuplicateBody"));
            return;
          }
          let customDirectory = directory.trim();
          let allowDuplicate = false;
          if (duplicateMode === "new") {
            const name = folderName.trim();
            if (name === "" || name === "." || name === ".." || name.includes("/") || name.includes("\\")) {
              setDuplicateError(t("templates.newFolderInvalid"));
              return;
            }
            customDirectory = `~/TianaTemplates/${name}`;
            allowDuplicate = true;
          }
          setCloning(true);
          setResult(null);
          setBuild(null);
          setPreviewUrl(null);
          setError(null);
          setDuplicateError(null);
          try {
            const params = new URLSearchParams({ name: template.id });
            if (allowDuplicate) params.set("allow", "1");
            if (customDirectory !== "") params.set("dir", customDirectory);
            if (sandboxCapability?.supported !== true || !sandboxEnabled) params.set("sandbox", "off");
            const payload = await tianaFetch(
              `/api/tiana/templates/clone?${params.toString()}`,
              { method: "POST" }
            );
            if (payload.duplicate === true && Array.isArray(payload.existing)) {
              setExistingLocal(payload.existing);
              setDuplicateMode("idle");
              setCloning(false);
              return;
            }
            if (payload.ok !== true || payload.error) {
              throw new Error(payload.error?.message || "Template clone did not succeed.");
            }
            if (!payload.workspace?.id) {
              throw new Error("The clone did not return a local workspace.");
            }
            rememberInstallNotice(payload.workspace);
            const guided = payload.workspace?.dshSession;
            if (guided?.ok && guided.ready === true && typeof onOpenSession === "function" && onOpenSession(guided.sessionId)) {
              setCloning(false);
              if (typeof onClose === "function") onClose();
              return;
            }
            setResult(payload);
            setBuild(payload.workspace);
            setCloning(false);
            setBuilding(true);
            beginPolling(payload.workspace.id);
          } catch (cause) {
            setCloning(false);
            setError(cause instanceof Error ? cause.message : String(cause));
          }
        };
        const retry = async () => {
          if (locked || !result?.workspace?.id) return;
          setBuilding(true);
          setError(null);
          setPreviewUrl(null);
          try {
            const retryParams = new URLSearchParams({ id: result.workspace.id });
            if (sandboxCapability?.supported !== true || !sandboxEnabled) retryParams.set("sandbox", "off");
            const payload = await tianaFetch(
              `/api/tiana/workspaces/prepare?${retryParams.toString()}`,
              { method: "POST" }
            );
            if (payload.ok !== true || payload.error || !payload.workspace) {
              throw new Error(payload.error?.message || "Local preview rebuild did not start.");
            }
            setBuild(payload.workspace);
            beginPolling(result.workspace.id);
          } catch (cause) {
            setBuilding(false);
            setError(cause instanceof Error ? cause.message : String(cause));
          }
        };
        const localAction = build?.status === "failed" || build?.status === "stopped" ? h(
          "button",
          {
            type: "button",
            className: "tiana-btn tiana-btn-primary",
            onClick: retry,
            disabled: locked
          },
          t("templates.retryBuild")
        ) : build?.status === "ready" ? h(
          "button",
          { type: "button", className: "tiana-btn tiana-btn-primary", disabled: true },
          t("templates.phaseReady")
        ) : h(
          "button",
          {
            type: "button",
            className: "tiana-btn tiana-btn-primary",
            onClick: clone,
            disabled: locked
          },
          cloning ? t("templates.cloning") : building ? phaseLabel ?? t("templates.cloning") : t("templates.cloneAction")
        );
        const duplicateFound = existingLocal !== null && existingLocal.length > 0;
        const duplicateNew = duplicateFound && duplicateMode === "new";
        const showCloneForm = existingLocal !== null && (!duplicateFound || duplicateNew);
        return h(
          "div",
          {
            className: "tiana-dialog-backdrop",
            onMouseDown: (event) => {
              if (event.target === event.currentTarget && !locked) onClose();
            }
          },
          h(
            "div",
            {
              className: "tiana-dialog tiana-fork-dialog",
              style: authenticated ? void 0 : { maxWidth: 420 },
              role: "dialog",
              "aria-modal": "true",
              "aria-label": t("templates.chooseInstall"),
              onMouseDown: (event) => event.stopPropagation()
            },
            h(
              "button",
              {
                type: "button",
                className: "tiana-dialog-close",
                onClick: onClose,
                disabled: locked,
                "aria-label": t("common.close"),
                title: t("common.close")
              },
              h(Icon, { name: "x", size: 17 })
            ),
            h(
              "div",
              { className: "tiana-fork-body" },
              h("div", { className: "tiana-dialog-kicker" }, t("templates.chooseInstall")),
              h("h2", { className: "tiana-dialog-title" }, template.title),
              h(TemplateAuthor, { template, t }),
              authenticated ? h("p", { className: "tiana-dialog-desc" }, t("templates.forkHint")) : null,
              authenticated ? null : h(AuthGate, { t, auth, ...authControls, reason: t("templates.installLogin") }),
              authenticated ? h(
                "div",
                { className: "tiana-install-options" },
                h(
                  "section",
                  { className: "tiana-install-option" },
                  h(
                    "div",
                    { className: "tiana-install-option-head" },
                    h("div", { className: "tiana-auth-icon" }, h(Icon, { name: "download", size: 20 })),
                    h(
                      "div",
                      null,
                      h("h3", null, t("templates.cloneTitle")),
                      h("p", { className: "tiana-auth-body" }, t("templates.cloneBody"))
                    )
                  ),
                  !authenticated ? null : existingLocal === null ? h("p", { className: "tiana-auth-note" }, t("templates.checkingLocal")) : duplicateFound && !duplicateNew ? h(
                    React.Fragment,
                    null,
                    h(
                      "div",
                      { className: "tiana-duplicate" },
                      h("div", { className: "tiana-duplicate-title" }, t("templates.localDuplicateTitle")),
                      h("p", { className: "tiana-duplicate-body" }, t("templates.localDuplicateBody")),
                      existingLocal.map((item) => h(
                        "div",
                        { key: item.id, className: "tiana-duplicate-row" },
                        h(
                          "div",
                          { className: "tiana-duplicate-info" },
                          h("div", { className: "tiana-duplicate-name", title: item.title }, item.title),
                          h("code", { title: item.directory }, item.directory)
                        ),
                        h(
                          "button",
                          {
                            type: "button",
                            className: "tiana-btn tiana-btn-ghost tiana-btn-small",
                            onClick: () => openExisting(item)
                          },
                          t("templates.openExisting")
                        )
                      )),
                      duplicateError === null ? null : h("p", { className: "tiana-auth-warn" }, duplicateError)
                    ),
                    h(
                      "button",
                      {
                        type: "button",
                        className: "tiana-btn tiana-btn-primary",
                        onClick: () => {
                          const used = new Set(existingLocal.map((item) => String(item.directory).split(/[\\/]/).pop()));
                          let candidate = copyFolderBase;
                          let index = 2;
                          while (used.has(candidate)) {
                            candidate = `${copyFolderBase}-${index}`;
                            index += 1;
                          }
                          setFolderName(candidate);
                          setDuplicateMode("new");
                          setDuplicateError(null);
                        }
                      },
                      t("templates.cloneAnother")
                    )
                  ) : showCloneForm ? h(
                    React.Fragment,
                    null,
                    duplicateNew ? h(
                      "label",
                      { className: "tiana-install-field" },
                      h("span", null, t("templates.newFolderName")),
                      h("input", {
                        type: "text",
                        value: folderName,
                        placeholder: `${copyFolderBase}-2`,
                        disabled: locked,
                        onChange: (event) => {
                          setFolderName(event.target.value);
                          setDuplicateError(null);
                        }
                      }),
                      h(
                        "small",
                        { className: "tiana-field-hint" },
                        `${t("templates.newFolderHint")}${folderName.trim() || template.id}`
                      )
                    ) : h(
                      "label",
                      { className: "tiana-install-field" },
                      h("span", null, t("templates.cloneDir")),
                      h("input", {
                        type: "text",
                        value: directory,
                        placeholder: `~/TianaTemplates/${copyFolderBase}`,
                        autoCorrect: "off",
                        autoCapitalize: "none",
                        spellCheck: false,
                        disabled: locked,
                        onChange: (event) => setDirectory(event.target.value)
                      })
                    ),
                    h(SandboxToggleSwitch, {
                      t,
                      capability: sandboxCapability,
                      enabled: sandboxEnabled,
                      disabled: locked,
                      onChange: (next) => {
                        setSandboxEnabled(next);
                        writeSandboxPreference(next);
                      }
                    }),
                    duplicateError === null ? null : h("p", { className: "tiana-auth-warn" }, duplicateError),
                    h(
                      "div",
                      { className: "tiana-install-option-actions" },
                      duplicateNew ? h(
                        "button",
                        {
                          type: "button",
                          className: "tiana-btn tiana-btn-ghost",
                          onClick: () => {
                            setDuplicateMode("idle");
                            setDuplicateError(null);
                          },
                          disabled: locked
                        },
                        t("templates.backToExisting")
                      ) : null,
                      localAction,
                      previewUrl ? h(
                        "a",
                        {
                          className: "tiana-btn tiana-btn-ghost",
                          href: previewUrl,
                          target: "_blank",
                          rel: "noopener noreferrer"
                        },
                        t("templates.previewOpen")
                      ) : null,
                      previewUrl ? h(
                        "button",
                        {
                          type: "button",
                          className: "tiana-btn tiana-btn-ghost",
                          onClick: retry,
                          disabled: locked
                        },
                        t("templates.retryBuild")
                      ) : null
                    )
                  ) : null,
                  result === null ? null : h(
                    "div",
                    { className: "tiana-install-result", role: "status" },
                    h("div", { className: "tiana-state-title" }, dsh?.ok ? t("templates.workspaceCreated") : t("templates.sourceCloned")),
                    h("code", null, `${t("templates.clonePath")}: ${result.directory}`),
                    dsh?.ok ? h(
                      "p",
                      { className: "tiana-auth-note" },
                      `${t("templates.dshWorkspace")}: ${dsh.title} · ${t("templates.workspaceSwitch")}`
                    ) : h(
                      "p",
                      { className: "tiana-auth-warn" },
                      dsh?.error?.message ?? t("templates.workspaceFailed")
                    ),
                    session?.ok ? h(
                      "p",
                      { className: session.renamed === false ? "tiana-auth-warn" : "tiana-auth-note" },
                      `${t("templates.guidedSession")}: ${session.title} · ${t("templates.sessionRefresh")}`
                    ) : h(
                      "p",
                      { className: "tiana-auth-warn" },
                      session?.error?.message ?? t("templates.sessionFailed")
                    ),
                    session?.ok && session.renamed === false ? h("p", { className: "tiana-auth-warn" }, t("templates.sessionRenameFailed")) : null,
                    session?.ok && session.ready === false ? h("p", { className: "tiana-auth-warn" }, session.readyError?.message ?? t("templates.sessionReadyFailed")) : null,
                    phaseLabel ? h("p", { className: "tiana-auth-note" }, phaseLabel) : null,
                    build?.warning ? h("p", { className: "tiana-auth-warn" }, build.warning) : null,
                    h("p", { className: "tiana-auth-note" }, t("templates.localMockNote"))
                  ),
                  error === null ? null : h("div", { className: "tiana-auth-error" }, error)
                ),
                h(
                  "section",
                  { className: "tiana-install-option" },
                  h(
                    "div",
                    { className: "tiana-install-option-head" },
                    h("div", { className: "tiana-auth-icon" }, h(Icon, { name: "globe", size: 20 })),
                    h(
                      "div",
                      null,
                      h("h3", null, t("templates.installTianaTitle")),
                      h("p", { className: "tiana-auth-body" }, t("templates.installTianaBody"))
                    )
                  ),
                  !authenticated ? null : installUrl && !locked ? h(
                    "a",
                    {
                      className: "tiana-btn tiana-btn-primary",
                      href: installUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      onClick: onClose
                    },
                    t("templates.installTianaAction")
                  ) : h(
                    "button",
                    { type: "button", className: "tiana-btn tiana-btn-primary", disabled: true },
                    t("templates.installTianaAction")
                  )
                )
              ) : null
            )
          )
        );
      }
      function SiteDeleteDialog({ t, site, busy, error, onCancel, onConfirm }) {
        return h(
          "div",
          {
            className: "tiana-dialog-backdrop",
            onMouseDown: (event) => {
              if (event.target === event.currentTarget && !busy) onCancel();
            }
          },
          h(
            "div",
            {
              className: "tiana-dialog tiana-dialog-message",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": t("sites.deleteTitle"),
              onMouseDown: (event) => event.stopPropagation()
            },
            h(
              "button",
              {
                type: "button",
                className: "tiana-dialog-close",
                onClick: onCancel,
                disabled: busy,
                "aria-label": t("common.close"),
                title: t("common.close")
              },
              h(Icon, { name: "x", size: 17 })
            ),
            h(
              "div",
              { className: "tiana-dialog-message-body" },
              h("h2", { className: "tiana-dialog-title" }, t("sites.deleteTitle")),
              h("p", { className: "tiana-dialog-desc" }, t("sites.deleteBody")),
              h("p", { className: "tiana-dialog-counts" }, site.title),
              h("p", { className: "tiana-auth-note" }, t("sites.deleteHint")),
              error === null ? null : h("div", { className: "tiana-auth-error" }, error),
              h(
                "div",
                { className: "tiana-dialog-actions" },
                h(
                  "button",
                  { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: onCancel, disabled: busy },
                  t("common.cancel")
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "tiana-btn tiana-btn-primary",
                    onClick: onConfirm,
                    disabled: busy
                  },
                  busy ? t("sites.deleting") : t("sites.delete")
                )
              )
            )
          )
        );
      }
      function Pagination({ t, page, totalPages, busy, hasNext, onPrevious, onNext }) {
        return h(
          "nav",
          { className: "tiana-pagination", "aria-label": t("pagination.label") },
          h("button", {
            type: "button",
            className: "tiana-btn tiana-btn-ghost tiana-btn-small",
            disabled: busy || page <= 1,
            onClick: onPrevious
          }, t("pagination.previous")),
          h("span", { role: "status" }, `${t("pagination.page")} ${page}${totalPages ? ` / ${totalPages}` : ""}`),
          h("button", {
            type: "button",
            className: "tiana-btn tiana-btn-ghost tiana-btn-small",
            disabled: busy || !hasNext,
            onClick: onNext
          }, t("pagination.next"))
        );
      }
      function SitesView({
        t,
        sites,
        tab,
        setTab,
        query,
        setQuery,
        onNotice,
        notice,
        onCloseNotice,
        auth,
        login,
        onStartLogin,
        onOpenLogin,
        onCopyLogin,
        onCancelLogin,
        onRetryStatus,
        sitesLoading,
        sitesError,
        onRetrySites,
        sharedUnavailable,
        onDeleteSite,
        onRefreshSites,
        page,
        total,
        totalPages,
        onPrevious,
        onNext
      }) {
        const authenticated = auth.phase === "authenticated";
        const sharedEmpty = tab === "shared" && sharedUnavailable;
        const emptyTitle = sharedEmpty ? t("sites.sharedUnavailable") : t("sites.empty");
        const emptyHint = sharedEmpty ? t("sites.sharedUnavailableHint") : t("sites.emptyHint");
        const [siteToDelete, setSiteToDelete] = React.useState(null);
        const [deleteBusy, setDeleteBusy] = React.useState(false);
        const [deleteError, setDeleteError] = React.useState(null);
        const requestDelete = (site) => {
          setDeleteError(null);
          setSiteToDelete(site);
        };
        const confirmDelete = async () => {
          if (siteToDelete === null) return;
          setDeleteBusy(true);
          setDeleteError(null);
          try {
            await onDeleteSite(siteToDelete);
            setSiteToDelete(null);
          } catch (error) {
            setDeleteError(error instanceof Error ? error.message : String(error));
          } finally {
            setDeleteBusy(false);
          }
        };
        return h(
          React.Fragment,
          null,
          h(
            "header",
            { className: "tiana-page-head" },
            h(
              "div",
              { className: "tiana-heading" },
              h("h1", null, t("sites.title")),
              h("p", { className: "tiana-subtitle" }, t("sites.subtitle"))
            ),
            h(
              "div",
              { className: "tiana-head-actions" },
              h(SearchBox, {
                value: query,
                onChange: setQuery,
                placeholder: t("sites.search"),
                disabled: !authenticated
              }),
              h(
                "button",
                {
                  type: "button",
                  className: "tiana-icon-btn",
                  onClick: onRefreshSites,
                  disabled: !authenticated || sitesLoading,
                  title: t("sites.refresh"),
                  "aria-label": t("sites.refresh")
                },
                h(Icon, { name: "refresh", size: 16 })
              )
            )
          ),
          notice === null ? null : h(Notice, { text: t(notice), onClose: onCloseNotice, t }),
          authenticated ? sitesLoading && sites.length === 0 ? h(
            "div",
            { className: "tiana-state" },
            h(Spinner, null),
            h("div", { className: "tiana-state-title" }, t("sites.loading"))
          ) : sitesError !== null && sites.length === 0 ? h(StateView, {
            title: t("sites.loadError"),
            message: sitesError.message,
            retryLabel: t("sites.retry"),
            onRetry: onRetrySites
          }) : h(
            React.Fragment,
            null,
            h(
              "div",
              { className: "tiana-tab-row" },
              h(
                "div",
                { className: "tiana-tabs" },
                SITE_TABS.map(
                  (item) => h(TabButton, {
                    key: item.id,
                    active: tab === item.id,
                    label: t(item.key),
                    onClick: () => setTab(item.id)
                  })
                )
              )
            ),
            sitesError === null ? null : h("p", { className: "tiana-load-more-error", role: "alert" }, sitesError.message),
            sites.length === 0 ? h(EmptyState, { title: emptyTitle, hint: emptyHint }) : h(
              "div",
              { className: "tiana-table", role: "table", "aria-label": t("sites.title") },
              h(
                "div",
                { className: "tiana-table-head", role: "row" },
                h("span", { role: "columnheader" }, t("sites.column.site")),
                h("span", { role: "columnheader" }, t("sites.column.share")),
                h("span", { role: "columnheader" }, t("sites.actions"))
              ),
              sites.map((site) => h(SiteRow, { key: site.id, site, t, onDelete: requestDelete }))
            ),
            h(
              "p",
              { className: "tiana-list-footer" },
              `${sites.length} / ${sharedEmpty ? 0 : total} ${t("sites.count")}`
            ),
            sharedEmpty ? null : h(Pagination, { t, page, totalPages, busy: sitesLoading, hasNext: page < totalPages, onPrevious, onNext })
          ) : h(AuthGate, {
            t,
            auth,
            login,
            onStartLogin,
            onOpenLogin,
            onCopyLogin,
            onCancelLogin,
            onRetryStatus
          }),
          siteToDelete === null ? null : h(SiteDeleteDialog, {
            t,
            site: siteToDelete,
            busy: deleteBusy,
            error: deleteError,
            onCancel: () => {
              if (!deleteBusy) {
                setSiteToDelete(null);
                setDeleteError(null);
              }
            },
            onConfirm: confirmDelete
          })
        );
      }
      function TemplatesView({
        t,
        templates,
        categories,
        query,
        setQuery,
        category,
        setCategory,
        onNotice,
        notice,
        onCloseNotice,
        auth,
        authControls,
        templatesLoading,
        templatesLoadingMore,
        templatesError,
        templatesMoreError,
        onRetryTemplates,
        onLoadMore,
        onRetryMore,
        hasMore,
        page,
        onPrevious,
        installOrigin,
        onOpenSession
      }) {
        const sentinelRef = React.useRef(null);
        React.useEffect(() => {
          if (!hasMore || templatesLoading || templatesLoadingMore || templatesMoreError || !sentinelRef.current) return void 0;
          const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) onLoadMore();
          }, { root: sentinelRef.current.closest(".tiana-content-scroll"), rootMargin: "240px" });
          observer.observe(sentinelRef.current);
          return () => observer.disconnect();
        }, [hasMore, templatesLoading, templatesLoadingMore, templatesMoreError, onLoadMore]);
        const authenticated = auth.phase === "authenticated";
        const [selectedName, setSelectedName] = React.useState(null);
        const [installTarget, setInstallTarget] = React.useState(null);
        const [detail, setDetail] = React.useState({ loading: false, item: null, error: null });
        const [detailAttempt, setDetailAttempt] = React.useState(0);
        const categoryOptions = [
          { id: "all", label: t("templates.category.all") },
          ...(categories ?? []).map((item) => ({ id: String(item.id), label: item.name }))
        ];
        const categoryNames = new Map((categories ?? []).map((item) => [String(item.id), item.name]));
        const installUrlFor = (name) => {
          if (typeof installOrigin !== "string" || installOrigin.length === 0) return null;
          const params = new URLSearchParams({ template_id: name, install: "1", _from: ACQUISITION_SOURCE });
          return `${installOrigin}/marketplace?${params.toString()}`;
        };
        const detailTemplate = detail.item ? mapTemplate(detail.item, 0, categoryNames) : null;
        React.useEffect(() => {
          if (selectedName === null) {
            setDetail({ loading: false, item: null, error: null });
            return void 0;
          }
          const controller = new AbortController();
          setDetail({ loading: true, item: null, error: null });
          void tianaFetch(
            `/api/tiana/template-detail?name=${encodeURIComponent(selectedName)}`,
            { signal: controller.signal }
          ).then((payload) => {
            if (controller.signal.aborted) return;
            if (payload.error) {
              setDetail({ loading: false, item: null, error: payload.error });
              return;
            }
            setDetail({ loading: false, item: payload.item, error: null });
          }).catch((error) => {
            if (!controller.signal.aborted) {
              setDetail({
                loading: false,
                item: null,
                error: { code: "DETAIL_FAILED", message: error.message }
              });
            }
          });
          return () => controller.abort();
        }, [selectedName, detailAttempt]);
        React.useEffect(() => {
          if (selectedName === null) return void 0;
          const onKey = (event) => {
            if (event.key === "Escape") {
              setSelectedName(null);
              setDetail({ loading: false, item: null, error: null });
            }
          };
          window.addEventListener("keydown", onKey);
          return () => window.removeEventListener("keydown", onKey);
        }, [selectedName]);
        const openDetail = (name) => {
          setDetail({ loading: true, item: null, error: null });
          setSelectedName(name);
        };
        const closeDetail = () => {
          setSelectedName(null);
          setDetail({ loading: false, item: null, error: null });
        };
        const openInstall = (template) => {
          closeDetail();
          setInstallTarget(template);
        };
        const retryDetail = () => {
          setDetail({ loading: true, item: null, error: null });
          setDetailAttempt((value) => value + 1);
        };
        return h(
          React.Fragment,
          null,
          h(
            "header",
            { className: "tiana-page-head" },
            h(
              "div",
              { className: "tiana-heading" },
              h("h1", null, t("templates.title")),
              h("p", { className: "tiana-subtitle" }, t("templates.subtitle"))
            ),
            h(
              "div",
              { className: "tiana-head-actions" },
              h(SearchBox, {
                value: query,
                onChange: setQuery,
                placeholder: t("templates.search")
              }),
              h("button", {
                type: "button",
                className: "tiana-icon-btn",
                onClick: onRetryTemplates,
                disabled: templatesLoading || templatesLoadingMore,
                title: t("templates.refresh"),
                "aria-label": t("templates.refresh")
              }, h(Icon, { name: "refresh", size: 16 }))
            )
          ),
          notice === null ? null : h(Notice, { text: t(notice), onClose: onCloseNotice, t }),
          h(
            "div",
            { className: "tiana-chips", role: "group", "aria-label": t("templates.title") },
            categoryOptions.map(
              (item) => h(
                "button",
                {
                  key: item.id,
                  type: "button",
                  className: `tiana-chip${category === item.id ? " is-active" : ""}`,
                  onClick: () => setCategory(item.id),
                  "aria-pressed": category === item.id
                },
                item.label
              )
            )
          ),
          templatesLoading && templates.length === 0 ? h(
            "div",
            { className: "tiana-state" },
            h(Spinner, null),
            h("div", { className: "tiana-state-title" }, t("templates.loading"))
          ) : templatesError !== null && templates.length === 0 ? h(StateView, {
            title: t("templates.loadError"),
            message: templatesError.message,
            retryLabel: t("templates.retry"),
            onRetry: onRetryTemplates
          }) : templates.length === 0 ? h(EmptyState, { title: t("templates.empty"), hint: t("templates.emptyHint") }) : h(
            React.Fragment,
            null,
            h(
              "div",
              { className: "tiana-template-grid" },
              templates.map(
                (template) => h(TemplateCard, {
                  key: template.id,
                  template,
                  t,
                  onPreview: () => openDetail(template.id),
                  onInstall: () => openInstall(template)
                })
              )
            ),
            h("div", { ref: sentinelRef, className: "tiana-template-sentinel", style: { height: 1 }, "aria-hidden": true }),
            templatesLoadingMore ? h(
              "div",
              { className: "tiana-load-more" },
              h(Spinner, null),
              h("span", null, t("templates.loadingMore"))
            ) : null,
            templatesMoreError !== null ? h(
              "div",
              { className: "tiana-load-more-error" },
              h("span", null, t("templates.loadMoreError")),
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: onRetryMore },
                t("templates.retryMore")
              )
            ) : null,
            !templatesLoading && !hasMore && templatesMoreError === null ? h("p", { className: "tiana-list-end" }, t("templates.allLoaded")) : null,
            h(
              "p",
              { className: "tiana-list-footer" },
              `${templates.length} ${t("templates.count")}`,
              h("span", { className: "tiana-footnote" }, ` · ${t("templates.footer")}`)
            )
          ),
          selectedName === null ? null : h(TemplateDetailDialog, {
            t,
            template: detailTemplate,
            loading: detail.loading,
            error: detail.error,
            onClose: closeDetail,
            onRetry: retryDetail,
            onInstall: () => {
              if (detailTemplate) openInstall(detailTemplate);
            },
            prompt: detail.item?.prompt ?? ""
          }),
          installTarget === null ? null : h(InstallChoiceDialog, {
            t,
            auth,
            authControls,
            template: installTarget,
            installUrl: installUrlFor(installTarget.id),
            onClose: () => setInstallTarget(null),
            onOpenSession
          })
        );
      }
      function TianaConversationPreview({ t, sessionId }) {
        const [workspace, setWorkspace] = React.useState(null);
        const [loading, setLoading] = React.useState(true);
        const [busy, setBusy] = React.useState(false);
        const [error, setError] = React.useState(null);
        const aliveRef = React.useRef(true);
        const shouldOpenRef = React.useRef(false);
        const sessionKey = typeof sessionId === "string" ? sessionId : "";
        const requestWorkspace = React.useCallback(async () => {
          if (sessionKey === "") return null;
          const payload = await tianaFetch(
            `/api/tiana/workspaces/for-session?id=${encodeURIComponent(sessionKey)}`
          );
          if (payload.error) throw new Error(payload.error.message);
          return payload.workspace ?? null;
        }, [sessionKey]);
        React.useEffect(() => {
          aliveRef.current = true;
          setWorkspace(null);
          setLoading(true);
          setBusy(false);
          setError(null);
          shouldOpenRef.current = false;
          if (sessionKey === "") {
            setLoading(false);
            return () => {
            };
          }
          void requestWorkspace().then((next) => {
            if (aliveRef.current) setWorkspace(next);
          }).catch((cause) => {
            if (aliveRef.current) setError(cause instanceof Error ? cause.message : String(cause));
          }).finally(() => {
            if (aliveRef.current) setLoading(false);
          });
          return () => {
            aliveRef.current = false;
            shouldOpenRef.current = false;
          };
        }, [requestWorkspace, sessionKey]);
        React.useEffect(() => {
          if (workspace?.status !== "preparing") return void 0;
          const timer = setTimeout(async () => {
            try {
              const next = await requestWorkspace();
              if (aliveRef.current) setWorkspace(next);
            } catch (cause) {
              if (aliveRef.current) {
                setError(cause instanceof Error ? cause.message : String(cause));
                setBusy(false);
              }
            }
          }, 1e3);
          return () => clearTimeout(timer);
        }, [workspace, requestWorkspace]);
        React.useEffect(() => {
          if (workspace?.status === "ready") {
            setBusy(false);
            if (shouldOpenRef.current && workspace.previewUrl) {
              shouldOpenRef.current = false;
              if (!openPreviewWindow(workspace.previewUrl)) setError(t("local.popupBlocked"));
            }
            if (!workspace.previewUrl) setError(t("preview.failed"));
            return;
          }
          if (workspace?.status === "failed") {
            setBusy(false);
            setError(workspace.error || t("preview.failed"));
            shouldOpenRef.current = false;
          }
        }, [workspace, t]);
        const startPreview = async () => {
          if (busy || workspace === null || workspace.status === "preparing") return;
          setBusy(true);
          setError(null);
          shouldOpenRef.current = true;
          try {
            const prepParams = new URLSearchParams({ id: workspace.id });
            if (!readSandboxPreference()) prepParams.set("sandbox", "off");
            const payload = await tianaFetch(
              `/api/tiana/workspaces/prepare?${prepParams.toString()}`,
              { method: "POST" }
            );
            if (payload.error) throw new Error(payload.error.message);
            if (payload.workspace) setWorkspace(payload.workspace);
          } catch (cause) {
            shouldOpenRef.current = false;
            setError(cause instanceof Error ? cause.message : String(cause));
            setBusy(false);
          }
        };
        if (loading || workspace === null) return null;
        const baseStyle = {
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          height: "26px",
          padding: "0 8px",
          border: "1px solid var(--dsw-alias-border-l1)",
          borderRadius: "7px",
          background: "transparent",
          color: "var(--dsw-alias-label-secondary)",
          font: "inherit",
          fontSize: "12px",
          lineHeight: 1,
          cursor: "pointer",
          textDecoration: "none",
          whiteSpace: "nowrap"
        };
        if (workspace.status === "ready" && workspace.previewUrl) {
          return h(
            "a",
            {
              href: workspace.previewUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              title: error ?? t("preview.title"),
              style: baseStyle
            },
            h(Icon, { name: "globe", size: 13 }),
            t("preview.button")
          );
        }
        if (workspace.status === "preparing") {
          return h(
            "button",
            {
              type: "button",
              disabled: true,
              title: t("preview.title"),
              style: { ...baseStyle, opacity: 0.6, cursor: "default" }
            },
            h(Icon, { name: "globe", size: 13 }),
            t("preview.building")
          );
        }
        return h(
          "button",
          {
            type: "button",
            onClick: startPreview,
            disabled: busy,
            title: error ?? t("preview.title"),
            style: busy ? { ...baseStyle, opacity: 0.6, cursor: "default" } : baseStyle
          },
          h(Icon, { name: "globe", size: 13 }),
          busy ? t("preview.building") : workspace.status === "failed" ? t("preview.retry") : t("preview.start")
        );
      }
      function LocalProjectsView({ t, items, sandboxCapability, sandboxEnabled, onToggleSandbox, loading, error, onRefresh, onPrepare, onStop, onOpenSession }) {
        const [busyId, setBusyId] = React.useState(null);
        const [actionError, setActionError] = React.useState(null);
        const useSandbox = sandboxCapability?.supported === true && sandboxEnabled;
        const pendingPreview = React.useRef(null);
        React.useEffect(() => {
          const pending = pendingPreview.current;
          if (!pending) return;
          const workspace = items.find((item) => item.id === pending.id);
          if (workspace?.status === "ready" && workspace.previewUrl && workspace.readyAt !== pending.readyAt) {
            if (!openPreviewWindow(workspace.previewUrl)) setActionError(t("local.popupBlocked"));
            pendingPreview.current = null;
          } else if (workspace?.status === "failed") {
            pendingPreview.current = null;
          }
        }, [items, t]);
        React.useEffect(() => () => {
          pendingPreview.current = null;
        }, []);
        const startPreview = async (workspace) => {
          if (busyId !== null) return;
          setBusyId(workspace.id);
          setActionError(null);
          pendingPreview.current = { id: workspace.id, readyAt: workspace.readyAt };
          try {
            await onPrepare(workspace.id, !useSandbox);
          } catch (cause) {
            pendingPreview.current = null;
            setActionError(cause instanceof Error ? cause.message : String(cause));
          } finally {
            setBusyId(null);
          }
        };
        const openSession = async (workspace) => {
          if (busyId !== null) return;
          setBusyId(workspace.id);
          setActionError(null);
          try {
            const payload = await tianaFetch(`/api/tiana/workspaces/session?id=${encodeURIComponent(workspace.id)}`, { method: "POST" });
            if (payload.error || !payload.session?.ready) throw new Error(payload.error?.message || t("templates.sessionFailed"));
            if (typeof onOpenSession !== "function" || !onOpenSession(payload.session.sessionId)) throw new Error(t("templates.sessionFailed"));
          } catch (cause) {
            setActionError(cause instanceof Error ? cause.message : String(cause));
          } finally {
            setBusyId(null);
          }
        };
        const stopPreview = async (workspace) => {
          setBusyId(workspace.id);
          setActionError(null);
          try {
            await onStop(workspace.id);
          } catch (cause) {
            setActionError(cause instanceof Error ? cause.message : String(cause));
          } finally {
            setBusyId(null);
          }
        };
        return h(
          React.Fragment,
          null,
          h(
            "header",
            { className: "tiana-page-head" },
            h(
              "div",
              { className: "tiana-heading" },
              h("h1", null, t("local.title")),
              h("p", { className: "tiana-subtitle" }, t("local.subtitle"))
            ),
            h(
              "div",
              { className: "tiana-head-actions" },
              h(SandboxToggleSwitch, {
                t,
                capability: sandboxCapability,
                enabled: sandboxEnabled,
                onChange: onToggleSandbox
              }),
              h(
                "button",
                {
                  type: "button",
                  className: "tiana-icon-btn",
                  onClick: onRefresh,
                  disabled: loading,
                  title: t("local.refresh"),
                  "aria-label": t("local.refresh")
                },
                h(Icon, { name: "refresh", size: 16 })
              )
            )
          ),
          actionError === null ? null : h("p", { className: "tiana-auth-warn" }, actionError),
          loading && items.length === 0 ? h(
            "div",
            { className: "tiana-state" },
            h(Spinner, null),
            h("div", { className: "tiana-state-title" }, t("local.title"))
          ) : error !== null ? h(StateView, {
            title: t("local.loadError"),
            message: error.message,
            retryLabel: t("local.retry"),
            onRetry: onRefresh
          }) : items.length === 0 ? h(EmptyState, { title: t("local.empty"), hint: t("local.emptyHint") }) : h(
            React.Fragment,
            null,
            h(
              "div",
              { className: "tiana-local-list" },
              items.map((workspace) => {
                const status = workspace.status ?? "stopped";
                const statusLabel = t(`local.status.${status}`);
                const cover = typeof workspace.template === "string" && workspace.template.length > 0 ? `/api/tiana/template-cover?name=${encodeURIComponent(workspace.template)}` : null;
                return h(
                  "article",
                  { key: workspace.id, className: "tiana-local-row" },
                  h(
                    "div",
                    { className: "tiana-local-thumb", "aria-hidden": true },
                    h(ApiImage, {
                      key: cover,
                      url: cover,
                      fallback: h("span", { className: "tiana-local-thumb-fallback" }, workspace.title.slice(0, 1))
                    })
                  ),
                  h(
                    "div",
                    { className: "tiana-local-main" },
                    h(
                      "div",
                      { className: "tiana-local-card-head" },
                      h("div", { className: "tiana-local-title", title: workspace.title }, workspace.title),
                      h(
                        "span",
                        { className: `tiana-local-status tiana-local-status-${status}` },
                        statusLabel
                      )
                    ),
                    h("div", { className: "tiana-local-path", title: workspace.directory }, workspace.directory),
                    h(
                      "div",
                      { className: "tiana-local-meta" },
                      workspace.dshWorkspace?.ok ? h("span", null, `${t("local.workspace")}: ${workspace.dshWorkspace.title}`) : null,
                      status === "ready" && workspace.sandbox ? h(
                        "span",
                        {
                          className: workspace.sandbox.confined ? "tiana-local-sandbox-ok" : "tiana-local-sandbox-warn",
                          title: workspace.sandbox.confined ? workspace.sandbox.enforcement || t("local.sandbox.confined") : workspace.sandbox.reason || t("local.sandbox.unconfined")
                        },
                        workspace.sandbox.confined ? `${t("local.sandbox.confined")}${workspace.sandbox.enforcement ? ` (${workspace.sandbox.enforcement})` : ""}` : t("local.sandbox.unconfined")
                      ) : null,
                      h("span", null, `${t("local.created")}: ${formatDate(workspace.createdAt)}`)
                    ),
                    workspace.warning ? h("p", { className: "tiana-local-warn", title: workspace.warning }, workspace.warning) : null,
                    status === "failed" && workspace.error ? h("p", { className: "tiana-local-error", title: workspace.error }, workspace.error) : null
                  ),
                  h(
                    "div",
                    { className: "tiana-local-actions", "aria-busy": status === "preparing" },
                    status === "ready" && workspace.previewUrl ? h(
                      "a",
                      {
                        className: "tiana-btn tiana-btn-primary tiana-btn-small",
                        href: workspace.previewUrl,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      },
                      t("local.openPreview")
                    ) : status === "preparing" ? h(
                      "button",
                      { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", disabled: true },
                      t("local.building")
                    ) : h(
                      "button",
                      {
                        type: "button",
                        className: "tiana-btn tiana-btn-primary tiana-btn-small",
                        onClick: () => startPreview(workspace),
                        disabled: busyId !== null
                      },
                      busyId === workspace.id ? t("local.building") : status === "failed" ? t("local.retryPreview") : t("local.startPreview")
                    ),
                    workspace.dshWorkspace?.ok ? h(
                      "button",
                      {
                        type: "button",
                        className: "tiana-btn tiana-btn-ghost tiana-btn-small",
                        onClick: () => openSession(workspace),
                        disabled: busyId !== null
                      },
                      t("local.openSession")
                    ) : null,
                    status === "ready" ? h(
                      "div",
                      { className: "tiana-preview-tools", role: "group", "aria-label": t("preview.title") },
                      h("button", {
                        type: "button",
                        className: "tiana-icon-btn",
                        title: t("templates.retryBuild"),
                        "aria-label": t("templates.retryBuild"),
                        disabled: busyId !== null,
                        onClick: () => startPreview(workspace)
                      }, h(Icon, { name: "refresh", size: 15 })),
                      h("button", {
                        type: "button",
                        className: "tiana-icon-btn tiana-stop-preview",
                        title: t("local.stopPreview"),
                        "aria-label": t("local.stopPreview"),
                        disabled: busyId !== null,
                        onClick: () => stopPreview(workspace)
                      }, h(Icon, { name: "stop", size: 14 }))
                    ) : null
                  )
                );
              })
            ),
            h(
              "p",
              { className: "tiana-list-footer" },
              `${items.length} ${t("local.count")}`
            )
          )
        );
      }
      function TianaInstallComplete({ t, sessionId }) {
        const [notice, setNotice] = React.useState(() => readInstallNotice());
        const [workspace, setWorkspace] = React.useState(null);
        const [busy, setBusy] = React.useState(false);
        const [error, setError] = React.useState(null);
        const [opened, setOpened] = React.useState(false);
        const dialogRef = React.useRef(null);
        const shouldOpenRef = React.useRef(false);
        const aliveRef = React.useRef(true);
        const active = notice !== null && notice.sessionId === sessionId;
        React.useEffect(() => {
          const sync = () => setNotice(readInstallNotice());
          sync();
          window.addEventListener("tiana:install-complete", sync);
          window.addEventListener("storage", sync);
          return () => {
            window.removeEventListener("tiana:install-complete", sync);
            window.removeEventListener("storage", sync);
          };
        }, []);
        React.useEffect(() => {
          if (!active) return void 0;
          const dialog = dialogRef.current;
          if (dialog !== null && !dialog.open) {
            try {
              dialog.showModal();
            } catch {
            }
          }
          return void 0;
        }, [active, notice]);
        React.useEffect(() => {
          if (!active) return void 0;
          aliveRef.current = true;
          setWorkspace(null);
          setBusy(false);
          setError(null);
          setOpened(false);
          void tianaFetch(`/api/tiana/workspaces/status?id=${encodeURIComponent(notice.workspaceId)}`).then((payload) => {
            if (!aliveRef.current) return;
            if (payload.error) throw new Error(payload.error.message);
            setWorkspace(payload.workspace ?? null);
          }).catch((cause) => {
            if (aliveRef.current) setError(cause instanceof Error ? cause.message : String(cause));
          });
          return () => {
            aliveRef.current = false;
            shouldOpenRef.current = false;
          };
        }, [active, notice]);
        React.useEffect(() => {
          if (!active || workspace?.status !== "preparing") return void 0;
          const timer = setTimeout(async () => {
            try {
              const payload = await tianaFetch(
                `/api/tiana/workspaces/status?id=${encodeURIComponent(notice.workspaceId)}`
              );
              if (!aliveRef.current) return;
              if (payload.error) throw new Error(payload.error.message);
              setWorkspace(payload.workspace ?? null);
            } catch (cause) {
              if (aliveRef.current) setError(cause instanceof Error ? cause.message : String(cause));
            }
          }, 1e3);
          return () => clearTimeout(timer);
        }, [active, notice, workspace]);
        React.useEffect(() => {
          if (!active || workspace === null) return;
          if (workspace.status === "ready" && workspace.previewUrl) {
            setBusy(false);
            if (shouldOpenRef.current) {
              shouldOpenRef.current = false;
              if (openPreviewWindow(workspace.previewUrl)) setOpened(true);
              else setError(t("local.popupBlocked"));
            }
            if (!workspace.previewUrl) setError(t("installComplete.error"));
            return;
          }
          if (workspace.status === "failed") {
            setBusy(false);
            setError(workspace.error || t("installComplete.error"));
            shouldOpenRef.current = false;
          }
        }, [active, workspace, t]);
        const dismiss = () => {
          clearInstallNotice();
          setNotice(null);
          shouldOpenRef.current = false;
          const dialog = dialogRef.current;
          if (dialog !== null && dialog.open) dialog.close();
        };
        const openPreview = async () => {
          if (!active || busy || notice === null) return;
          if (workspace?.status === "ready" && workspace.previewUrl) {
            if (openPreviewWindow(workspace.previewUrl)) setOpened(true);
            else setError(t("local.popupBlocked"));
            return;
          }
          shouldOpenRef.current = true;
          setBusy(true);
          setOpened(false);
          setError(null);
          try {
            const prepParams = new URLSearchParams({ id: notice.workspaceId });
            if (!readSandboxPreference()) prepParams.set("sandbox", "off");
            const payload = await tianaFetch(
              `/api/tiana/workspaces/prepare?${prepParams.toString()}`,
              { method: "POST" }
            );
            if (payload.error || !payload.workspace) {
              throw new Error(payload.error?.message || t("installComplete.error"));
            }
            setWorkspace(payload.workspace);
          } catch (cause) {
            shouldOpenRef.current = false;
            setBusy(false);
            setError(cause instanceof Error ? cause.message : String(cause));
          }
        };
        if (!active) return null;
        const ready = workspace?.status === "ready" && typeof workspace.previewUrl === "string";
        const preparing = busy || workspace?.status === "preparing";
        const label = preparing ? t("installComplete.building") : ready ? t("installComplete.openPreview") : workspace?.status === "failed" ? t("installComplete.retry") : t("installComplete.startPreview");
        return h(
          "dialog",
          {
            ref: dialogRef,
            className: "tiana-install-complete",
            "aria-label": t("installComplete.title"),
            onCancel: (event) => {
              event.preventDefault();
              dismiss();
            },
            style: {
              border: "none",
              borderRadius: "14px",
              padding: 0,
              width: "min(560px, calc(100vw - 32px))",
              maxHeight: "calc(100vh - 32px)",
              overflow: "auto",
              background: "var(--dsw-alias-bg-layer-1)",
              color: "var(--dsw-alias-label-primary)",
              boxShadow: "var(--dsw-elevation-panel, 0 20px 60px rgba(0,0,0,0.28))"
            }
          },
          h(
            "style",
            null,
            ".tiana-install-complete::backdrop{background:rgba(0,0,0,.38);backdrop-filter:blur(2px)}.tiana-install-complete .tiana-btn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 13px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}.tiana-install-complete .tiana-btn-primary{background:var(--dsw-alias-state-business-primary, #5265ff);border-color:transparent;color:#fff}.tiana-install-complete .tiana-btn-ghost{color:var(--dsw-alias-label-secondary)}.tiana-install-complete .tiana-btn:disabled{opacity:.55;cursor:default}.tiana-install-complete .tiana-icon-btn{display:inline-grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}.tiana-install-complete .tiana-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.tiana-install-complete .tiana-spinner{width:12px;height:12px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:tiana-spin .8s linear infinite}@keyframes tiana-spin{to{transform:rotate(360deg)}}"
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: "12px", padding: "22px 24px 20px" } },
            h(
              "div",
              { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" } },
              h(
                "div",
                null,
                h(
                  "div",
                  { style: { display: "flex", alignItems: "center", gap: "9px", marginBottom: "4px" } },
                  h(Icon, { name: "download", size: 20 }),
                  h("h2", { style: { margin: 0, fontSize: "17px", lineHeight: "24px" } }, t("installComplete.title"))
                ),
                h("div", { style: { fontSize: "13px", fontWeight: 600 } }, notice.title)
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "tiana-icon-btn",
                  onClick: dismiss,
                  "aria-label": t("common.close"),
                  title: t("common.close")
                },
                h(Icon, { name: "x", size: 16 })
              )
            ),
            h("p", { style: { margin: 0, fontSize: "13px", lineHeight: "20px", color: "var(--dsw-alias-label-secondary)" } }, t("installComplete.body")),
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "4px" } },
              h("span", { style: { fontSize: "11px", color: "var(--dsw-alias-label-tertiary)" } }, t("installComplete.path")),
              h("code", { style: { fontSize: "12px", lineHeight: "18px", overflowWrap: "anywhere", color: "var(--dsw-alias-label-secondary)" } }, notice.directory)
            ),
            h(
              "div",
              {
                style: {
                  border: "1px solid var(--dsw-alias-border-l1)",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  fontSize: "12px",
                  lineHeight: "19px",
                  color: "var(--dsw-alias-label-secondary)"
                }
              },
              h("div", null, t("installComplete.teach")),
              h("div", { style: { marginTop: "4px", color: "var(--dsw-alias-label-tertiary)" } }, t("installComplete.localProjects"))
            ),
            workspace?.warning ? h("p", { style: { margin: 0, padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--dsw-alias-state-warn-primary, #d99b26)", fontSize: "12px", lineHeight: "18px", color: "var(--dsw-alias-state-warn-primary, #d99b26)" } }, workspace.warning) : null,
            opened ? h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-label-secondary)" } }, t("installComplete.opened")) : null,
            error === null ? null : h("p", { style: { margin: 0, fontSize: "12px", color: "var(--dsw-alias-state-error-primary, #d05b5b)" } }, error),
            h(
              "div",
              { style: { display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "4px" } },
              h(
                "button",
                { type: "button", className: "tiana-btn tiana-btn-ghost", onClick: dismiss },
                t("installComplete.close")
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "tiana-btn tiana-btn-primary",
                  onClick: openPreview,
                  disabled: preparing
                },
                preparing ? h(Spinner, null) : null,
                label
              )
            )
          )
        );
      }
      function TianaPanel({ t, initialSection = "templates", onOpenSession }) {
        const [section, setSection] = React.useState(initialSection);
        const [siteTab, setSiteTab] = React.useState("mine");
        const [siteQuery, setSiteQuery] = React.useState("");
        const [templateQuery, setTemplateQuery] = React.useState("");
        const [templateCategory, setTemplateCategory] = React.useState("all");
        const [notice, setNotice] = React.useState(null);
        const [auth, setAuth] = React.useState({ phase: "checking", error: null });
        const [login, setLogin] = React.useState(null);
        const [bootstrapState, setBootstrapState] = React.useState(null);
        const [bootstrapRetrying, setBootstrapRetrying] = React.useState(false);
        const wasBlockingRef = React.useRef(false);
        const statusTriggeredRef = React.useRef(false);
        const [sitesData, setSitesData] = React.useState({ loading: false, items: [], error: null, page: 1, total: 0, totalPages: 0 });
        const siteRequestRef = React.useRef(0);
        const siteBusyRef = React.useRef(false);
        const siteRetryRef = React.useRef(1);
        const [spacesData, setSpacesData] = React.useState({
          loading: false,
          items: [],
          currentTenantId: null,
          switching: null,
          error: null
        });
        const localRequestRef = React.useRef(0);
        const [localData, setLocalData] = React.useState({ loading: true, items: [], sandbox: null, error: null });
        const [sandboxEnabled, setSandboxEnabled] = React.useState(() => readSandboxPreference());
        React.useEffect(() => {
          const sync = () => setSandboxEnabled(readSandboxPreference());
          window.addEventListener("tiana:sandbox-pref", sync);
          window.addEventListener("storage", sync);
          return () => {
            window.removeEventListener("tiana:sandbox-pref", sync);
            window.removeEventListener("storage", sync);
          };
        }, []);
        const [templateInitialCache] = React.useState(() => readTemplateCatalogCache());
        const [templatesData, setTemplatesData] = React.useState(() => templatesDataFromCache(templateInitialCache) ?? {
          page: 1,
          loading: true,
          loadingMore: false,
          items: [],
          categories: [],
          nextCursor: null,
          origin: null,
          error: null,
          moreError: null
        });
        const loginStartingRef = React.useRef(false);
        const loginAttemptRef = React.useRef(0);
        const loginPopupRef = React.useRef(null);
        const pendingSpaceRef = React.useRef(null);
        const switchSpaceRef = React.useRef(null);
        const startLoginRef = React.useRef(null);
        const switchingSpaceRef = React.useRef(false);
        const spacesRequestRef = React.useRef(0);
        const templateRequestRef = React.useRef(0);
        const templateLoadingMoreRef = React.useRef(false);
        const templateCursorsRef = React.useRef([""]);
        const templateRetryRef = React.useRef(null);
        const templateCacheSkipRef = React.useRef(templateInitialCache !== null);
        const authenticated = auth.phase === "authenticated";
        const checkStatus = React.useCallback(async () => {
          setAuth({ phase: "checking", error: null });
          try {
            const payload = await tianaFetch("/api/tiana/status");
            if (payload.loggedIn === true) {
              setAuth({ phase: "authenticated", error: null });
              return;
            }
            if (payload.error && payload.error.code !== "AUTH_REQUIRED") {
              setAuth({ phase: "error", error: payload.error });
              return;
            }
            setAuth({ phase: "anonymous", error: null });
          } catch (error) {
            setAuth({
              phase: "error",
              error: { code: "STATUS_FAILED", message: error.message, nextAction: "" }
            });
          }
        }, []);
        const loadSites = React.useCallback(async (page = 1) => {
          if (siteBusyRef.current || switchingSpaceRef.current) return;
          siteBusyRef.current = true;
          const requestId = ++siteRequestRef.current;
          siteRetryRef.current = page;
          setSitesData((current) => ({ ...current, loading: true, error: null }));
          try {
            const params = new URLSearchParams({ page: String(page) });
            if (siteQuery.trim()) params.set("q", siteQuery.trim());
            const payload = await tianaFetch(`/api/tiana/sites?${params}`);
            if (requestId !== siteRequestRef.current) return;
            if (payload.error) throw Object.assign(new Error(payload.error.message), { payload });
            setSitesData({
              loading: false,
              items: (payload.items ?? []).map(mapSite),
              error: null,
              page: payload.page,
              total: payload.total,
              totalPages: payload.totalPages
            });
          } catch (error) {
            if (requestId !== siteRequestRef.current) return;
            setSitesData((current) => ({
              ...current,
              loading: false,
              error: error.payload?.error ?? { code: "SITES_FAILED", message: error.message }
            }));
          } finally {
            if (requestId === siteRequestRef.current) siteBusyRef.current = false;
          }
        }, [siteQuery]);
        const loadLocalProjects = React.useCallback(async (silent = false) => {
          const requestId = ++localRequestRef.current;
          if (!silent) setLocalData((current) => ({ ...current, loading: true, error: null }));
          try {
            const payload = await tianaFetch("/api/tiana/workspaces");
            if (requestId !== localRequestRef.current) return;
            if (payload.error) throw new Error(payload.error.message || "Local projects failed.");
            setLocalData({
              loading: false,
              items: Array.isArray(payload.items) ? payload.items : [],
              sandbox: payload.sandbox ?? { supported: false, enforcement: null, reason: null },
              error: null
            });
          } catch (error) {
            if (requestId !== localRequestRef.current) return;
            setLocalData((current) => ({
              ...current,
              loading: false,
              error: { code: "LOCAL_PROJECTS_FAILED", message: error instanceof Error ? error.message : String(error) }
            }));
          }
        }, []);
        const loadSpaces = React.useCallback(async () => {
          const requestId = ++spacesRequestRef.current;
          setSpacesData((current) => ({ ...current, loading: true, error: null }));
          try {
            const payload = await tianaFetch("/api/tiana/spaces");
            if (requestId !== spacesRequestRef.current) return;
            if (payload.error) {
              throw Object.assign(new Error(payload.error.message || "Could not load Tiana spaces."), { payload });
            }
            setSpacesData((current) => ({
              loading: false,
              items: Array.isArray(payload.items) ? payload.items : [],
              currentTenantId: typeof payload.currentTenantId === "string" ? payload.currentTenantId : null,
              switching: current.switching,
              error: null
            }));
          } catch (error) {
            if (requestId !== spacesRequestRef.current) return;
            setSpacesData((current) => ({
              ...current,
              loading: false,
              switching: current.switching,
              error: error.payload?.error ?? {
                code: "SPACES_FAILED",
                message: error instanceof Error ? error.message : String(error)
              }
            }));
          }
        }, []);
        const switchSpace = React.useCallback(async (tenantId, { afterLogin = false } = {}) => {
          if (switchingSpaceRef.current || typeof tenantId !== "string" || tenantId.length === 0 || tenantId === spacesData.currentTenantId) return;
          switchingSpaceRef.current = true;
          spacesRequestRef.current += 1;
          siteRequestRef.current += 1;
          siteBusyRef.current = false;
          setSitesData({ loading: false, items: [], error: null, page: 1, total: 0, totalPages: 0 });
          setSpacesData((current) => ({ ...current, switching: tenantId, error: null }));
          try {
            if (afterLogin) {
              const current = await tianaFetch("/api/tiana/spaces");
              if (current.ok === true && !current.error && current.currentTenantId === tenantId) {
                await loadSpaces();
                return true;
              }
            }
            const payload = await tianaFetch(
              `/api/tiana/spaces/switch?id=${encodeURIComponent(tenantId)}`,
              { method: "POST" }
            );
            if (payload.ok !== true || payload.error) {
              throw Object.assign(new Error(payload.error?.message || "Could not switch Tiana space."), { payload });
            }
            setSpacesData((current) => ({ ...current, currentTenantId: payload.tenantId }));
            await loadSpaces();
            return true;
          } catch (error) {
            const requiresLogin = error.payload?.requiresLogin === true;
            const switchError = error.payload?.error ?? {
              code: "SPACE_SWITCH_FAILED",
              message: error instanceof Error ? error.message : String(error)
            };
            setSpacesData((current) => ({
              ...current,
              switching: null,
              error: requiresLogin && !afterLogin ? null : switchError
            }));
            switchingSpaceRef.current = false;
            if (requiresLogin) {
              setAuth({ phase: "anonymous", error: afterLogin ? switchError : null });
              setSitesData({ loading: false, items: [], error: null, page: 1, total: 0, totalPages: 0 });
              if (afterLogin) {
                setNotice(error.message);
              } else {
                pendingSpaceRef.current = tenantId;
                void startLoginRef.current?.();
              }
            }
            return !requiresLogin;
          } finally {
            switchingSpaceRef.current = false;
            setSpacesData((current) => ({ ...current, switching: null }));
          }
        }, [loadSpaces, spacesData.currentTenantId]);
        switchSpaceRef.current = switchSpace;
        React.useEffect(() => {
          if (!authenticated) {
            spacesRequestRef.current += 1;
            setSpacesData({ loading: false, items: [], currentTenantId: null, switching: null, error: null });
            return void 0;
          }
          void loadSpaces();
          return void 0;
        }, [authenticated, loadSpaces]);
        React.useEffect(() => {
          void loadLocalProjects();
        }, [loadLocalProjects]);
        React.useEffect(() => {
          if (section !== "local") return void 0;
          void loadLocalProjects(true);
          return void 0;
        }, [section, loadLocalProjects]);
        React.useEffect(() => {
          if (localData.loading) return void 0;
          const preparing = localData.items.some((item) => item.status === "preparing");
          if (section !== "local" && !preparing) return void 0;
          const timer = setTimeout(() => void loadLocalProjects(true), preparing ? 1500 : 3e3);
          return () => clearTimeout(timer);
        }, [section, localData, loadLocalProjects]);
        const prepareLocal = React.useCallback(async (id, sandboxOff = false) => {
          const params = new URLSearchParams({ id });
          if (sandboxOff) params.set("sandbox", "off");
          const payload = await tianaFetch(
            `/api/tiana/workspaces/prepare?${params.toString()}`,
            { method: "POST" }
          );
          if (payload.error || !payload.workspace) {
            throw new Error(payload.error?.message || "Local preview did not start.");
          }
          setLocalData((current) => ({
            ...current,
            items: current.items.map((item) => item.id === id ? payload.workspace : item)
          }));
          return payload.workspace;
        }, []);
        const deleteSite = React.useCallback(async (site) => {
          const payload = await tianaFetch(
            `/api/tiana/sites/delete?id=${encodeURIComponent(site.id)}`,
            { method: "POST" }
          );
          if (payload.ok !== true || payload.error) {
            throw new Error(payload.error?.message || "Tiana site deletion did not succeed.");
          }
          setSitesData((current) => ({
            ...current,
            items: current.items.filter((item) => item.id !== site.id)
          }));
          siteBusyRef.current = false;
          void loadSites(sitesData.items.length === 1 ? Math.max(1, sitesData.page - 1) : sitesData.page);
          setNotice("sites.noticeDeleted");
        }, [loadSites, sitesData.items.length, sitesData.page]);
        const loadTemplatePage = React.useCallback(async ({ query, category, after, reset, page = 1 }) => {
          templateRetryRef.current = { query, category, after, reset, page };
          const requestId = ++templateRequestRef.current;
          if (reset) {
            templateCursorsRef.current = [""];
            templateLoadingMoreRef.current = false;
            setTemplatesData((current) => ({
              ...current,
              loading: true,
              loadingMore: false,
              items: [],
              nextCursor: null,
              error: null,
              moreError: null
            }));
          } else {
            templateLoadingMoreRef.current = true;
            setTemplatesData((current) => ({
              ...current,
              loadingMore: true,
              moreError: null
            }));
          }
          try {
            const params = new URLSearchParams();
            if (after) params.set("after", after);
            if (category !== "all") params.set("category", category);
            if (query) params.set("q", query);
            const payload = await tianaFetch(
              `/api/tiana/templates${params.size === 0 ? "" : `?${params.toString()}`}`
            );
            if (requestId !== templateRequestRef.current) return;
            if (payload.error) {
              throw Object.assign(new Error(payload.error.message || "Template catalog failed."), { payload });
            }
            if (payload.nextCursor && payload.nextCursor === after) throw new Error("Template cursor did not advance.");
            templateCursorsRef.current[page - 1] = after;
            const responseCategories = Array.isArray(payload.categories) ? payload.categories : [];
            if (reset && after === "" && query === "" && category === "all" && !payload.error) {
              writeTemplateCatalogCache({
                items: payload.items,
                categories: responseCategories,
                nextCursor: payload.nextCursor,
                origin: payload.origin
              });
            }
            setTemplatesData((current) => {
              const categories = responseCategories.length > 0 ? responseCategories : current.categories;
              const categoryNames = new Map(categories.map((item) => [String(item.id), item.name]));
              const offset = (page - 1) * 18;
              const mapped = (payload.items ?? []).map((item, index) => mapTemplate(item, offset + index, categoryNames));
              return {
                loading: false,
                loadingMore: false,
                page,
                items: reset ? mapped : [...new Map([...current.items, ...mapped].map((item) => [item.id, item])).values()],
                categories,
                nextCursor: payload.nextCursor ?? null,
                origin: typeof payload.origin === "string" ? payload.origin : current.origin,
                error: null,
                moreError: null
              };
            });
            if (responseCategories.length > 0) {
              setTemplateCategory((current) => {
                if (current === "all") return current;
                return responseCategories.some((item) => String(item.id) === current) ? current : "all";
              });
            }
          } catch (error) {
            if (requestId !== templateRequestRef.current) return;
            const payloadError = error.payload?.error ?? {
              code: "TEMPLATES_FAILED",
              message: error instanceof Error ? error.message : String(error)
            };
            if (reset) {
              setTemplatesData((current) => ({
                ...current,
                loading: false,
                loadingMore: false,
                items: [],
                nextCursor: null,
                error: payloadError,
                moreError: null
              }));
            } else {
              setTemplatesData((current) => ({
                ...current,
                loadingMore: false,
                moreError: payloadError
              }));
            }
          } finally {
            if (requestId === templateRequestRef.current) {
              templateLoadingMoreRef.current = false;
            }
          }
        }, []);
        const triggerStatusOnce = React.useCallback(() => {
          statusTriggeredRef.current = true;
          void checkStatus();
        }, [checkStatus]);
        React.useEffect(() => {
          let cancelled = false;
          void tianaFetch("/api/tiana/bootstrap").then((payload) => {
            if (cancelled) return;
            if (payload?.blocking === true) {
              wasBlockingRef.current = true;
              setBootstrapState(payload);
              return;
            }
            setBootstrapState(payload?.blocking === false ? payload : null);
            triggerStatusOnce();
          }).catch(() => {
            if (cancelled) return;
            setBootstrapState(null);
            triggerStatusOnce();
          });
          return () => {
            cancelled = true;
          };
        }, [triggerStatusOnce]);
        React.useEffect(() => {
          if (bootstrapState?.blocking !== true || bootstrapState?.phase !== "running") {
            return void 0;
          }
          let cancelled = false;
          let timer;
          const poll = async () => {
            try {
              const payload = await tianaFetch("/api/tiana/bootstrap");
              if (cancelled) return;
              if (payload?.blocking === true) {
                wasBlockingRef.current = true;
                setBootstrapState(payload);
                if (payload.phase === "running") {
                  timer = setTimeout(poll, 800);
                }
                return;
              }
              setBootstrapState(payload?.blocking === false ? payload : null);
              if (wasBlockingRef.current || !statusTriggeredRef.current) {
                wasBlockingRef.current = false;
                triggerStatusOnce();
              }
            } catch {
              if (cancelled) return;
              timer = setTimeout(poll, 800);
            }
          };
          timer = setTimeout(poll, 800);
          return () => {
            cancelled = true;
            clearTimeout(timer);
          };
        }, [bootstrapState?.blocking, bootstrapState?.phase, triggerStatusOnce]);
        const retryBootstrap = React.useCallback(async (registry) => {
          if (bootstrapRetrying) return;
          setBootstrapRetrying(true);
          try {
            const trimmed = typeof registry === "string" ? registry.trim() : "";
            const requestOptions = trimmed ? {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ registry: trimmed })
            } : { method: "POST" };
            const payload = await tianaFetch("/api/tiana/bootstrap/retry", requestOptions);
            if (payload?.blocking === true) {
              wasBlockingRef.current = true;
              setBootstrapState(payload);
            } else {
              wasBlockingRef.current = false;
              setBootstrapState(payload?.blocking === false ? payload : null);
              triggerStatusOnce();
            }
          } catch (error) {
            setBootstrapState((current) => ({
              ...current ?? { phase: "error", blocking: true, ready: false, steps: [] },
              phase: "error",
              blocking: true,
              error: error instanceof Error ? error.message : String(error)
            }));
          } finally {
            setBootstrapRetrying(false);
          }
        }, [bootstrapRetrying, triggerStatusOnce]);
        React.useEffect(() => {
          if (section !== "templates") return void 0;
          if (templateCacheSkipRef.current && templateQuery.trim() === "" && templateCategory === "all" && templatesData.items.length > 0) {
            templateCacheSkipRef.current = false;
            return void 0;
          }
          templateCacheSkipRef.current = false;
          templateRequestRef.current += 1;
          templateLoadingMoreRef.current = false;
          setTemplatesData((current) => ({
            ...current,
            loading: true,
            loadingMore: false,
            nextCursor: null,
            error: null,
            moreError: null
          }));
          const timer = setTimeout(() => {
            void loadTemplatePage({
              query: templateQuery.trim(),
              category: templateCategory,
              after: "",
              reset: true
            });
          }, 250);
          return () => {
            clearTimeout(timer);
            templateRequestRef.current += 1;
          };
        }, [section, templateQuery, templateCategory, loadTemplatePage]);
        React.useEffect(() => {
          siteRequestRef.current += 1;
          siteBusyRef.current = false;
          setSitesData({ loading: authenticated, items: [], error: null, page: 1, total: 0, totalPages: 0 });
          if (section !== "sites" || !authenticated || spacesData.switching !== null) return void 0;
          const timer = setTimeout(() => {
            void loadSites();
          }, 250);
          return () => {
            clearTimeout(timer);
            siteRequestRef.current += 1;
            siteBusyRef.current = false;
          };
        }, [section, authenticated, loadSites, spacesData.currentTenantId, spacesData.switching]);
        React.useEffect(() => {
        }, [authenticated]);
        React.useEffect(() => {
          if (notice === null) return void 0;
          const timer = setTimeout(() => setNotice(null), 4200);
          return () => clearTimeout(timer);
        }, [notice]);
        const loadMoreTemplates = React.useCallback(() => {
          if (templateLoadingMoreRef.current || templatesData.loading || templatesData.nextCursor === null) {
            return;
          }
          templateLoadingMoreRef.current = true;
          void loadTemplatePage({
            query: templateQuery.trim(),
            category: templateCategory,
            after: templatesData.nextCursor,
            page: (templatesData.page ?? 1) + 1,
            reset: false
          });
        }, [
          templatesData.loading,
          templatesData.nextCursor,
          templatesData.page,
          templateQuery,
          templateCategory,
          loadTemplatePage
        ]);
        const retryTemplates = React.useCallback(() => {
          void loadTemplatePage({
            query: templateQuery.trim(),
            category: templateCategory,
            after: "",
            reset: true
          });
        }, [templateQuery, templateCategory, loadTemplatePage]);
        const startLogin = React.useCallback(async () => {
          if (loginStartingRef.current) return;
          loginStartingRef.current = true;
          const attempt = ++loginAttemptRef.current;
          try {
            const popup = openAuthWindow("about:blank");
            loginPopupRef.current = popup;
            const popupBlocked = popup === null;
            setLogin({
              loading: true,
              verificationUri: null,
              retryAfter: 2,
              error: null,
              copied: false,
              openFailed: popupBlocked,
              autoOpened: !popupBlocked
            });
            setAuth({ phase: "starting", error: null });
            try {
              const payload = await tianaFetch("/api/tiana/login/start", { method: "POST" });
              if (attempt !== loginAttemptRef.current) return;
              if (payload.loggedIn === true) {
                closeAuthWindow(popup);
                loginPopupRef.current = null;
                const target = pendingSpaceRef.current;
                pendingSpaceRef.current = null;
                const ready = target === null || await switchSpaceRef.current?.(target, { afterLogin: true });
                if (attempt !== loginAttemptRef.current) return;
                setLogin(null);
                if (ready) setAuth({ phase: "authenticated", error: null });
                return;
              }
              if (payload.pending === true && typeof payload.verificationUri === "string") {
                let openFailed = popupBlocked;
                if (!openFailed) {
                  if (popup.closed) {
                    openFailed = true;
                  } else {
                    try {
                      popup.location.href = payload.verificationUri;
                    } catch {
                      openFailed = true;
                    }
                  }
                }
                setLogin({
                  loading: false,
                  verificationUri: payload.verificationUri,
                  retryAfter: typeof payload.retryAfter === "number" ? payload.retryAfter : 2,
                  expiresAt: payload.expiresAt ?? null,
                  error: null,
                  copied: false,
                  openFailed,
                  autoOpened: !openFailed
                });
                setAuth({ phase: "pending", error: null });
                return;
              }
              closeAuthWindow(popup);
              setLogin({
                loading: false,
                verificationUri: null,
                retryAfter: 2,
                error: payload.error ?? { code: "LOGIN_START_FAILED", message: "Login did not start." },
                copied: false,
                openFailed: false,
                autoOpened: false
              });
              setAuth({ phase: "anonymous", error: null });
            } catch (error) {
              if (attempt !== loginAttemptRef.current) return;
              closeAuthWindow(popup);
              setLogin({
                loading: false,
                verificationUri: null,
                retryAfter: 2,
                error: { code: "LOGIN_START_FAILED", message: error.message },
                copied: false,
                openFailed: false,
                autoOpened: false
              });
              setAuth({ phase: "anonymous", error: null });
            }
          } finally {
            if (attempt === loginAttemptRef.current) loginStartingRef.current = false;
          }
        }, []);
        startLoginRef.current = startLogin;
        const cancelLogin = React.useCallback(() => {
          loginAttemptRef.current += 1;
          loginStartingRef.current = false;
          pendingSpaceRef.current = null;
          closeAuthWindow(loginPopupRef.current);
          loginPopupRef.current = null;
          setLogin(null);
          void checkStatus();
        }, [checkStatus]);
        React.useEffect(() => {
          if (auth.phase !== "pending" || !login?.verificationUri || login?.error) return void 0;
          const attempt = loginAttemptRef.current;
          let cancelled = false;
          let timer;
          const schedule = (seconds) => {
            clearTimeout(timer);
            timer = setTimeout(poll, Math.max(2, Math.min(seconds ?? 2, 5)) * 1e3);
          };
          const poll = async () => {
            try {
              const payload = await tianaFetch("/api/tiana/login/resume", { method: "POST" });
              if (cancelled) return;
              if (payload.loggedIn === true) {
                closeAuthWindow(loginPopupRef.current);
                loginPopupRef.current = null;
                const target = pendingSpaceRef.current;
                pendingSpaceRef.current = null;
                const ready = target === null || await switchSpaceRef.current?.(target, { afterLogin: true });
                if (cancelled || attempt !== loginAttemptRef.current) return;
                setLogin(null);
                if (ready) setAuth({ phase: "authenticated", error: null });
                return;
              }
              if (payload.pending === true) {
                schedule(payload.retryAfter);
                return;
              }
              if (payload.error) {
                setLogin((current) => current === null ? current : { ...current, error: payload.error });
                return;
              }
              schedule(3);
            } catch {
              if (!cancelled) schedule(3);
            }
          };
          schedule(login.retryAfter);
          return () => {
            cancelled = true;
            clearTimeout(timer);
          };
        }, [auth.phase, login?.verificationUri, login?.retryAfter, login?.error]);
        const openLogin = React.useCallback(() => {
          if (!login?.verificationUri) return;
          const popup = openAuthWindow(login.verificationUri);
          loginPopupRef.current = popup;
          if (popup === null) {
            setLogin((current) => current === null ? current : { ...current, openFailed: true, autoOpened: false });
          } else {
            setLogin((current) => current === null ? current : { ...current, openFailed: false, autoOpened: true });
          }
        }, [login?.verificationUri]);
        const copyLogin = React.useCallback(async () => {
          if (!login?.verificationUri) return;
          try {
            await navigator.clipboard.writeText(login.verificationUri);
            setLogin((current) => current === null ? current : { ...current, copied: true });
            setTimeout(() => {
              setLogin((current) => current === null ? current : { ...current, copied: false });
            }, 2e3);
          } catch {
          }
        }, [login?.verificationUri]);
        const directLogin = React.useCallback(() => {
          if (auth.phase === "pending" && login?.verificationUri) {
            openLogin();
            return;
          }
          void startLogin();
        }, [auth.phase, login?.verificationUri, openLogin, startLogin]);
        const settingsUrl = React.useMemo(() => {
          if (typeof templatesData.origin !== "string" || templatesData.origin.length === 0) return null;
          try {
            return withAcquisitionSource(`${new URL(templatesData.origin).origin}/console/settings`);
          } catch {
            return null;
          }
        }, [templatesData.origin]);
        const [capabilities, setCapabilities] = React.useState({ status: "loading", value: null });
        const [isNarrow, setIsNarrow] = React.useState(() => typeof window !== "undefined" && window.innerWidth <= 760);
        const [navCollapsed, setNavCollapsed] = React.useState(false);
        const [navHasMoreBelow, setNavHasMoreBelow] = React.useState(false);
        const [railPopover, setRailPopover] = React.useState(null);
        const [railSpaceHasMore, setRailSpaceHasMore] = React.useState(false);
        const [narrowMenuOpen, setNarrowMenuOpen] = React.useState(false);
        const [narrowAccountOpen, setNarrowAccountOpen] = React.useState(false);
        const [spaceGeneration, setSpaceGeneration] = React.useState(1);
        const dirtyRef = React.useRef(false);
        const [pendingLeaveAction, setPendingLeaveAction] = React.useState(null);
        const rootRef = React.useRef(null);
        const navListRef = React.useRef(null);
        const narrowModuleWrapRef = React.useRef(null);
        const narrowModuleBtnRef = React.useRef(null);
        const narrowAccountWrapRef = React.useRef(null);
        const narrowAccountBtnRef = React.useRef(null);
        const railActionsWrapRef = React.useRef(null);
        const railSpaceBtnRef = React.useRef(null);
        const railAccountBtnRef = React.useRef(null);
        const railSpacePopRef = React.useRef(null);
        React.useEffect(() => {
          const el = rootRef.current;
          if (!el) return;
          const measure = () => setIsNarrow((el.clientWidth || window.innerWidth) <= 760);
          measure();
          if (typeof ResizeObserver === "function") {
            const ro = new ResizeObserver(measure);
            ro.observe(el);
            return () => ro.disconnect();
          }
          window.addEventListener("resize", measure);
          return () => window.removeEventListener("resize", measure);
        }, []);
        const setDirty = React.useCallback((flag) => {
          dirtyRef.current = Boolean(flag);
        }, []);
        const confirmLeaveIfDirty = React.useCallback((action) => {
          if (!dirtyRef.current) {
            action();
            return;
          }
          setPendingLeaveAction(() => action);
        }, []);
        const loadCapabilities = React.useCallback(async (signal) => {
          setCapabilities((prev) => prev.status === "ready" ? prev : { status: "loading", value: null });
          try {
            const payload = await tianaFetch("/api/tiana/capabilities", { signal });
            if (signal?.aborted) return;
            if (payload?.ok === false || payload?.error) {
              setCapabilities({ status: "error", value: null });
            } else {
              const value = payload?.data && typeof payload.data === "object" ? payload.data : payload && typeof payload === "object" ? payload : {};
              setCapabilities({ status: "ready", value });
            }
          } catch {
            if (!signal?.aborted) setCapabilities({ status: "error", value: null });
          }
        }, []);
        React.useEffect(() => {
          const ac = new AbortController();
          void loadCapabilities(ac.signal);
          return () => ac.abort();
        }, [loadCapabilities]);
        React.useEffect(() => {
          setSpaceGeneration((g) => g + 1);
        }, [spacesData.currentTenantId, auth.phase]);
        const updateNavScrollFade = React.useCallback(() => {
          const el = navListRef.current;
          if (!el) return;
          setNavHasMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 4);
        }, []);
        React.useEffect(() => {
          const el = navListRef.current;
          if (!el) return;
          updateNavScrollFade();
          if (typeof ResizeObserver === "function") {
            const ro = new ResizeObserver(updateNavScrollFade);
            ro.observe(el);
            return () => ro.disconnect();
          }
          window.addEventListener("resize", updateNavScrollFade);
          return () => window.removeEventListener("resize", updateNavScrollFade);
        }, [updateNavScrollFade, capabilities.status, navCollapsed, isNarrow]);
        React.useEffect(() => {
          if (!narrowMenuOpen) return;
          const onKey = (e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              setNarrowMenuOpen(false);
              narrowModuleBtnRef.current?.focus?.({ preventScroll: true });
            }
          };
          const onDown = (e) => {
            if (!narrowModuleWrapRef.current?.contains(e.target)) {
              setNarrowMenuOpen(false);
            }
          };
          window.addEventListener("keydown", onKey);
          document.addEventListener("pointerdown", onDown);
          return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onDown);
          };
        }, [narrowMenuOpen]);
        React.useEffect(() => {
          if (!narrowAccountOpen) return;
          const onKey = (e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              setNarrowAccountOpen(false);
              narrowAccountBtnRef.current?.focus?.({ preventScroll: true });
            }
          };
          const onDown = (e) => {
            if (!narrowAccountWrapRef.current?.contains(e.target)) {
              setNarrowAccountOpen(false);
            }
          };
          window.addEventListener("keydown", onKey);
          document.addEventListener("pointerdown", onDown);
          return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onDown);
          };
        }, [narrowAccountOpen]);
        React.useEffect(() => {
          if (!railPopover) return;
          const trigger = railPopover === "space" ? railSpaceBtnRef.current : railAccountBtnRef.current;
          const onKey = (e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              setRailPopover(null);
              trigger?.focus?.({ preventScroll: true });
            }
          };
          const onDown = (e) => {
            if (!railActionsWrapRef.current?.contains(e.target)) {
              setRailPopover(null);
            }
          };
          window.addEventListener("keydown", onKey);
          document.addEventListener("pointerdown", onDown);
          return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onDown);
          };
        }, [railPopover]);
        React.useEffect(() => {
          if (railPopover !== "space") return;
          const el = railSpacePopRef.current;
          if (!el) return;
          const check = () => setRailSpaceHasMore(el.scrollHeight - el.scrollTop - el.clientHeight > 4);
          check();
          el.addEventListener("scroll", check);
          return () => el.removeEventListener("scroll", check);
        }, [railPopover, spacesData.items.length]);
        const logout = React.useCallback(async () => {
          siteRequestRef.current += 1;
          siteBusyRef.current = false;
          dirtyRef.current = false;
          setRailPopover(null);
          setNarrowAccountOpen(false);
          try {
            await tianaFetch("/api/tiana/logout", { method: "POST" });
            setAuth({ phase: "anonymous", error: null });
            setLogin(null);
            setSitesData({ loading: false, items: [], error: null, page: 1, total: 0, totalPages: 0 });
          } catch (error) {
            setNotice(error.message);
          }
        }, []);
        const sites = React.useMemo(() => {
          if (!authenticated) return [];
          return siteTab === "shared" ? [] : sitesData.items;
        }, [authenticated, sitesData.items, siteTab]);
        const guardedSwitchSpace = React.useCallback((tenantId, opts) => {
          if (opts?.afterLogin) {
            return switchSpace(tenantId, opts);
          }
          confirmLeaveIfDirty(() => {
            setRailPopover(null);
            void switchSpace(tenantId, opts);
          });
        }, [confirmLeaveIfDirty, switchSpace]);
        const switchSection = (next) => {
          if (next === section) {
            setNarrowMenuOpen(false);
            return;
          }
          confirmLeaveIfDirty(() => {
            dirtyRef.current = false;
            setSection(next);
            setNotice(null);
            setNarrowMenuOpen(false);
          });
        };
        const devNavItems = [
          { id: "templates", icon: "layout", label: t("nav.templates"), legacy: true },
          { id: "local", icon: "grid", label: t("nav.local"), legacy: true }
        ];
        const cap = capabilities.value;
        const cloudNavItems = [
          { id: "sites", icon: "globe", label: t("nav.sites"), legacy: true, visible: true },
          { id: "functions", icon: "cpu", label: t("nav.functions"), visible: cap?.function_enabled === true },
          { id: "third-party", icon: "plugs", label: t("nav.thirdParty"), visible: cap?.third_party_service_menu_enabled === true },
          { id: "databases", icon: "database", label: t("nav.databases"), visible: true },
          { id: "files", icon: "folder", label: t("nav.files"), visible: true },
          { id: "secrets", icon: "lock", label: t("nav.secrets"), visible: cap?.vault_enabled === true },
          { id: "repositories", icon: "gitBranch", label: t("nav.repositories"), visible: true }
        ].filter((item) => item.visible);
        const allNavItems = [...devNavItems, ...cloudNavItems];
        const activeNavItem = allNavItems.find((item) => item.id === section) || devNavItems[0];
        const currentSpace = spacesData.items.find((s) => s.tenantId === spacesData.currentTenantId) || null;
        const showSpacePill = spacesData.items.length > 1;
        const consoleOrigin = typeof templatesData.origin === "string" && templatesData.origin ? templatesData.origin : "https://console.tianacloud.com";
        const renderNavIcon = (item) => item.legacy ? h(Icon, { name: item.icon, size: 17 }) : h(ConsoleIcon, { name: item.icon, size: 17 });
        const renderNavButton = (item) => h(
          "button",
          {
            key: item.id,
            type: "button",
            className: `tiana-nav-item${section === item.id ? " is-active" : ""}`,
            "aria-current": section === item.id ? "page" : void 0,
            title: navCollapsed ? item.label : void 0,
            "aria-label": item.label,
            onClick: () => switchSection(item.id)
          },
          renderNavIcon(item),
          h("span", null, item.label)
        );
        return h(
          "section",
          { ref: rootRef, className: `tiana-root${isNarrow ? " is-narrow" : ""}`, "aria-label": t("panel") },
          h("style", { key: "tiana-styles" }, `${CSS_TEXT}
${CONSOLE_CSS}`),
          // Narrow container topbar (<= 760px) — mounted exclusively when narrow so SpacePicker stays unique in DOM
          isNarrow ? h(
            "div",
            { className: "tiana-narrow-bar" },
            h(
              "div",
              { ref: narrowModuleWrapRef, className: "tiana-module-switcher" },
              h(
                "button",
                {
                  ref: narrowModuleBtnRef,
                  type: "button",
                  className: "tiana-module-trigger",
                  "aria-haspopup": "menu",
                  "aria-expanded": narrowMenuOpen,
                  "aria-label": t("nav.switchModule"),
                  onClick: () => {
                    setNarrowMenuOpen((v) => !v);
                    setNarrowAccountOpen(false);
                  }
                },
                renderNavIcon(activeNavItem),
                h("span", { className: "tiana-module-trigger-label" }, activeNavItem.label),
                h(ConsoleIcon, { name: "chevronDown", size: 14 })
              ),
              narrowMenuOpen ? h(
                "div",
                { className: "tiana-module-menu", role: "menu", "aria-label": t("nav.label") },
                h("div", { className: "tiana-nav-group-label" }, t("nav.group.dev")),
                ...devNavItems.map(renderNavButton),
                h("div", { className: "tiana-nav-group-label" }, t("nav.group.cloud")),
                ...cloudNavItems.map(renderNavButton),
                capabilities.status === "error" ? h(
                  "div",
                  { className: "tiana-nav-cap-retry" },
                  h("span", null, t("nav.capabilitiesError")),
                  h("button", { type: "button", onClick: () => void loadCapabilities() }, t("nav.capabilitiesRetry"))
                ) : null
              ) : null
            ),
            h(
              "div",
              { ref: narrowAccountWrapRef, className: "tiana-narrow-right" },
              authenticated && spacesData.items.length > 1 ? h(
                "div",
                { className: "tiana-space-row", style: { maxWidth: "150px" } },
                h(SpacePicker, {
                  t,
                  spaces: spacesData.items,
                  currentSpaceId: spacesData.currentTenantId,
                  loading: spacesData.loading,
                  switching: spacesData.switching,
                  onSwitch: guardedSwitchSpace
                })
              ) : null,
              h(
                "button",
                {
                  ref: narrowAccountBtnRef,
                  type: "button",
                  className: "tiana-rail-icon-btn",
                  "aria-label": t("nav.accountMenu"),
                  "aria-expanded": narrowAccountOpen,
                  onClick: () => {
                    setNarrowAccountOpen((v) => !v);
                    setNarrowMenuOpen(false);
                  }
                },
                h(ConsoleIcon, { name: "user", size: 15 }),
                h("span", { className: `tiana-account-dot${authenticated ? " is-on" : ""}`, style: { position: "absolute", right: "4px", top: "4px" } })
              ),
              narrowAccountOpen ? h(
                "div",
                { className: "tiana-account-menu-popover", role: "menu", "aria-label": t("nav.accountMenu") },
                h("div", { style: { fontSize: "12px", fontWeight: 600 } }, authenticated ? t("auth.connected") : t("auth.signedOut")),
                authenticated ? h(
                  React.Fragment,
                  null,
                  settingsUrl ? h("a", { href: settingsUrl, target: "_blank", rel: "noopener noreferrer", className: "tiana-account-settings" }, t("account.settings")) : null,
                  h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: logout }, t("auth.logout"))
                ) : h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
                  setNarrowAccountOpen(false);
                  directLogin();
                } }, t("auth.login"))
              ) : null
            )
          ) : (
            // Desktop / wide-container left navigation (196px <-> 52px)
            h(
              "aside",
              { className: `tiana-nav${navCollapsed ? " is-collapsed" : ""}` },
              h(
                "div",
                { className: "tiana-nav-top" },
                h("span", { className: "tiana-nav-title" }, t("panel")),
                h(
                  "button",
                  {
                    type: "button",
                    className: "tiana-nav-collapse-btn",
                    "aria-label": navCollapsed ? t("nav.expand") : t("nav.collapse"),
                    title: navCollapsed ? t("nav.expand") : t("nav.collapse"),
                    onClick: () => {
                      setNavCollapsed((v) => !v);
                      setRailPopover(null);
                    }
                  },
                  h(ConsoleIcon, { name: "sidebarToggle", size: 16 })
                )
              ),
              h(
                "nav",
                {
                  ref: navListRef,
                  className: `tiana-nav-items${navHasMoreBelow ? " has-more-below" : ""}`,
                  "aria-label": t("nav.label"),
                  onScroll: updateNavScrollFade
                },
                h("div", { className: "tiana-nav-group-label" }, t("nav.group.dev")),
                ...devNavItems.map(renderNavButton),
                h("div", { className: "tiana-nav-group-label" }, t("nav.group.cloud")),
                ...cloudNavItems.map(renderNavButton),
                capabilities.status === "error" ? h(
                  "div",
                  { className: "tiana-nav-cap-retry" },
                  h("span", null, t("nav.capabilitiesError")),
                  h("button", { type: "button", onClick: () => void loadCapabilities() }, t("nav.capabilitiesRetry"))
                ) : null
              ),
              h(
                "div",
                { className: "tiana-nav-bottom" },
                navCollapsed ? h(
                  "div",
                  { ref: railActionsWrapRef, className: "tiana-rail-compact-actions" },
                  authenticated && spacesData.items.length > 1 ? h(
                    "button",
                    {
                      ref: railSpaceBtnRef,
                      type: "button",
                      className: "tiana-rail-icon-btn",
                      "aria-label": t("space.open"),
                      title: currentSpace?.displayName || t("space.open"),
                      onClick: () => setRailPopover((p) => p === "space" ? null : "space")
                    },
                    h(ConsoleIcon, { name: "grid", size: 15 })
                  ) : null,
                  h(
                    "button",
                    {
                      ref: railAccountBtnRef,
                      type: "button",
                      className: "tiana-rail-icon-btn",
                      "aria-label": t("nav.accountMenu"),
                      title: authenticated ? t("auth.connected") : t("auth.signedOut"),
                      onClick: () => setRailPopover((p) => p === "account" ? null : "account")
                    },
                    h(ConsoleIcon, { name: "user", size: 15 }),
                    h("span", { className: `tiana-account-dot${authenticated ? " is-on" : ""}`, style: { position: "absolute", right: "4px", top: "4px" } })
                  ),
                  railPopover === "space" ? h(
                    "div",
                    { ref: railSpacePopRef, className: `tiana-rail-popover${railSpaceHasMore ? " has-more-below" : ""}`, role: "listbox", "aria-label": t("space.open") },
                    ...spacesData.items.map(
                      (sp) => h(
                        "button",
                        {
                          key: sp.tenantId,
                          type: "button",
                          role: "option",
                          "aria-selected": sp.tenantId === spacesData.currentTenantId,
                          className: `tiana-space-option${sp.tenantId === spacesData.currentTenantId ? " is-current" : ""}`,
                          onClick: () => guardedSwitchSpace(sp.tenantId)
                        },
                        h("span", { className: "tiana-space-option-name" }, sp.displayName),
                        sp.tenantId === spacesData.currentTenantId ? h(ConsoleIcon, { name: "check", size: 14 }) : null
                      )
                    )
                  ) : null,
                  railPopover === "account" ? h(
                    "div",
                    { className: "tiana-rail-popover", role: "menu", "aria-label": t("nav.accountMenu") },
                    h("div", { style: { fontSize: "12px", fontWeight: 600, marginBottom: "8px" } }, authenticated ? t("auth.connected") : t("auth.signedOut")),
                    authenticated ? h(
                      "div",
                      { style: { display: "flex", flexDirection: "column", gap: "6px" } },
                      settingsUrl ? h("a", { href: settingsUrl, target: "_blank", rel: "noopener noreferrer", className: "tiana-account-settings" }, t("account.settings")) : null,
                      h("button", { type: "button", className: "tiana-btn tiana-btn-ghost tiana-btn-small", onClick: logout }, t("auth.logout"))
                    ) : h("button", { type: "button", className: "tiana-btn tiana-btn-primary tiana-btn-small", onClick: () => {
                      setRailPopover(null);
                      directLogin();
                    } }, t("auth.login"))
                  ) : null
                ) : h(AccountBadge, {
                  t,
                  auth,
                  loginError: login?.error ?? (auth.phase === "error" ? auth.error : null),
                  onLogout: logout,
                  onLogin: directLogin,
                  onCancelLogin: cancelLogin,
                  spaces: spacesData.items,
                  currentSpaceId: spacesData.currentTenantId,
                  spacesLoading: spacesData.loading,
                  switchingSpace: spacesData.switching,
                  spaceError: spacesData.error,
                  onSwitchSpace: guardedSwitchSpace,
                  settingsUrl
                }),
                h("div", { className: "tiana-nav-footer" }, t("nav.footer"))
              )
            )
          ),
          h(
            "div",
            { className: "tiana-content" },
            h(
              "div",
              { className: "tiana-content-scroll" },
              CONSOLE_SECTIONS.has(section) ? authenticated ? h(
                React.Fragment,
                null,
                notice ? h(Notice, { text: notice, onClose: () => setNotice(null), t }) : null,
                h(ConsoleViewRouter, {
                  section,
                  t,
                  spaceGeneration,
                  spaceName: currentSpace?.displayName || "",
                  showSpacePill,
                  consoleOrigin,
                  setDirty,
                  confirmLeaveIfDirty,
                  onNotice: setNotice
                })
              ) : h(AuthGate, {
                t,
                auth,
                login,
                onStartLogin: startLogin,
                onOpenLogin: openLogin,
                onCopyLogin: copyLogin,
                onCancelLogin: cancelLogin,
                onRetryStatus: checkStatus
              }) : section === "local" ? h(LocalProjectsView, {
                t,
                items: localData.items,
                sandboxCapability: localData.sandbox,
                sandboxEnabled,
                onToggleSandbox: (next) => {
                  setSandboxEnabled(next);
                  writeSandboxPreference(next);
                },
                loading: localData.loading,
                error: localData.error,
                onRefresh: () => loadLocalProjects(),
                onPrepare: prepareLocal,
                onStop: async (id) => {
                  const payload = await tianaFetch(`/api/tiana/workspaces/stop?id=${encodeURIComponent(id)}`, { method: "POST" });
                  if (payload.error) throw new Error(payload.error.message);
                  await loadLocalProjects(true);
                },
                onOpenSession
              }) : section === "sites" ? h(SitesView, {
                t,
                sites,
                tab: siteTab,
                setTab: setSiteTab,
                query: siteQuery,
                setQuery: setSiteQuery,
                onNotice: setNotice,
                notice,
                onCloseNotice: () => setNotice(null),
                auth,
                login,
                onStartLogin: startLogin,
                onOpenLogin: openLogin,
                onCopyLogin: copyLogin,
                onCancelLogin: cancelLogin,
                onRetryStatus: checkStatus,
                sitesLoading: sitesData.loading,
                sitesError: sitesData.error,
                onRetrySites: () => loadSites(siteRetryRef.current),
                sharedUnavailable: true,
                onDeleteSite: deleteSite,
                onRefreshSites: () => loadSites(),
                page: sitesData.page,
                total: sitesData.total,
                totalPages: sitesData.totalPages,
                onPrevious: () => loadSites(sitesData.page - 1),
                onNext: () => loadSites(sitesData.page + 1)
              }) : h(TemplatesView, {
                t,
                templates: templatesData.items,
                categories: templatesData.categories,
                query: templateQuery,
                setQuery: setTemplateQuery,
                category: templateCategory,
                setCategory: setTemplateCategory,
                onNotice: setNotice,
                notice,
                onCloseNotice: () => setNotice(null),
                auth,
                authControls: { login, onStartLogin: startLogin, onOpenLogin: openLogin, onCopyLogin: copyLogin, onCancelLogin: cancelLogin, onRetryStatus: checkStatus },
                templatesLoading: templatesData.loading,
                templatesLoadingMore: templatesData.loadingMore,
                templatesError: templatesData.error,
                templatesMoreError: templatesData.moreError,
                onRetryTemplates: retryTemplates,
                onLoadMore: loadMoreTemplates,
                onRetryMore: () => {
                  if (!templateLoadingMoreRef.current && templateRetryRef.current) void loadTemplatePage(templateRetryRef.current);
                },
                hasMore: templatesData.nextCursor !== null,
                page: templatesData.page ?? 1,
                onPrevious: () => {
                  if (templateLoadingMoreRef.current || templatesData.loading) return;
                  void loadTemplatePage({
                    query: templateQuery.trim(),
                    category: templateCategory,
                    after: templateCursorsRef.current[(templatesData.page ?? 1) - 2] ?? "",
                    page: (templatesData.page ?? 1) - 1,
                    reset: false
                  });
                },
                installOrigin: templatesData.origin,
                onOpenSession
              })
            )
          ),
          h(BootstrapOverlay, {
            t,
            state: bootstrapState,
            retrying: bootstrapRetrying,
            onRetry: retryBootstrap
          }),
          h(ConfirmDialog, {
            open: pendingLeaveAction !== null,
            title: t("dirty.title"),
            body: t("dirty.body"),
            confirmLabel: t("dirty.confirm"),
            cancelLabel: t("dirty.cancel"),
            danger: true,
            onConfirm: () => {
              const run = pendingLeaveAction;
              dirtyRef.current = false;
              setPendingLeaveAction(null);
              run?.();
            },
            onCancel: () => setPendingLeaveAction(null)
          })
        );
      }
      const TIANA_SPIDER_PATHS = [
        "M3710 9439 c-41 -27 -82 -52 -90 -56 -55 -26 -602 -402 -633 -435 -46 -51 -64 -110 -72 -248 -3 -58 -10 -157 -15 -220 -15 -182 -31 -465 -31 -548 1 -43 -6 -165 -14 -272 -9 -107 -19 -245 -23 -306 -9 -117 -11 -123 -91 -231 -12 -16 -24 -39 -28 -53 -10 -32 -10 -446 -1 -483 12 -50 57 -115 111 -161 63 -54 498 -415 652 -541 61 -49 135 -112 166 -140 30 -27 113 -98 185 -156 195 -162 188 -153 181 -204 -4 -23 -13 -58 -21 -76 -22 -50 -29 -72 -31 -89 -1 -8 -21 -67 -45 -130 -56 -151 -100 -280 -105 -305 -3 -11 -19 -63 -36 -116 -29 -89 -30 -99 -20 -151 15 -69 42 -107 120 -165 72 -53 85 -34 -114 -163 -138 -89 -705 -465 -865 -573 -104 -71 -153 -128 -177 -205 -16 -53 -33 -582 -36 -1147 -2 -395 -6 -383 168 -585 374 -436 842 -940 871 -940 8 0 14 2 14 5 0 9 -133 229 -160 265 -15 19 -45 67 -67 105 -34 60 -146 240 -267 430 -18 28 -56 91 -86 140 -29 50 -86 139 -126 198 -103 153 -100 123 -80 717 9 272 19 539 22 593 9 143 23 161 222 291 86 57 180 120 207 139 59 41 544 360 661 435 45 29 91 52 103 52 20 0 52 -15 181 -89 68 -38 103 -39 153 -4 46 32 67 69 67 117 0 53 -16 79 -73 116 -29 19 -88 60 -132 92 -44 32 -125 90 -180 129 -115 81 -125 91 -125 136 0 32 65 229 135 413 20 52 54 145 75 205 21 61 57 160 80 220 46 124 77 208 78 215 2 16 83 239 117 325 21 52 37 99 40 115 3 18 49 147 55 155 4 6 37 96 73 200 116 338 163 449 206 488 80 72 201 95 308 57 91 -32 128 -75 174 -205 12 -33 37 -103 56 -155 19 -52 51 -147 73 -210 21 -63 51 -146 66 -185 15 -38 53 -144 84 -235 32 -91 70 -196 84 -235 14 -38 46 -126 70 -195 24 -69 67 -188 96 -265 29 -77 53 -147 55 -155 4 -17 84 -234 122 -330 14 -35 26 -69 27 -75 1 -5 5 -16 9 -22 5 -7 6 -13 3 -13 -3 0 1 -19 9 -41 38 -108 41 -105 -297 -344 -177 -126 -188 -137 -188 -200 0 -59 27 -103 81 -130 40 -21 68 -18 119 12 135 79 164 93 186 93 22 0 131 -66 356 -215 50 -33 97 -64 106 -70 9 -5 104 -68 211 -139 515 -339 493 -322 510 -409 12 -63 45 -1013 40 -1148 -4 -91 -6 -101 -48 -180 -24 -46 -76 -133 -115 -194 -40 -60 -105 -164 -146 -230 -40 -66 -97 -156 -126 -200 -28 -44 -79 -125 -112 -180 -33 -55 -78 -129 -100 -165 -63 -100 -132 -222 -132 -231 0 -26 34 0 110 83 47 51 121 131 165 178 44 47 116 126 160 175 44 49 123 137 175 195 52 58 129 146 170 195 40 50 102 122 137 161 123 139 118 109 119 724 0 294 -2 627 -5 740 -6 205 -6 205 -43 265 -54 88 -51 86 -348 282 -80 53 -189 125 -243 162 -54 36 -147 97 -205 135 -279 181 -368 240 -384 254 -16 14 -13 18 45 62 61 47 117 100 104 100 -3 0 1 16 9 35 19 47 18 95 -5 160 -11 30 -18 55 -16 55 2 0 -12 44 -31 98 -60 166 -115 326 -119 344 -2 9 -23 69 -46 133 -50 140 -50 140 52 222 40 32 147 120 238 195 382 317 654 540 773 636 229 185 228 184 225 507 -2 233 -2 233 -35 277 -90 119 -83 95 -103 345 -10 126 -18 273 -18 328 -1 55 -7 204 -16 330 -8 127 -19 307 -25 400 -27 434 4 378 -331 602 -437 293 -579 381 -579 358 0 -6 138 -151 322 -340 239 -246 260 -269 280 -312 20 -46 36 -190 37 -333 1 -80 21 -472 56 -1045 17 -288 19 -297 82 -388 47 -68 47 -68 56 -185 9 -104 8 -125 -8 -176 -19 -59 -27 -68 -162 -178 -29 -24 -115 -94 -190 -157 -132 -109 -211 -174 -545 -443 -81 -65 -172 -142 -203 -169 -37 -34 -56 -47 -60 -37 -2 7 -29 81 -60 164 -30 83 -55 156 -55 162 0 5 -32 95 -70 198 -39 104 -72 198 -75 209 -2 11 -4 21 -6 23 -1 1 -2 5 -3 10 -1 4 -9 27 -19 52 -83 222 -128 350 -133 374 -19 107 -158 271 -278 327 -255 119 -590 48 -739 -158 -59 -83 -100 -181 -251 -613 -36 -102 -79 -221 -96 -265 -17 -44 -33 -96 -36 -115 -3 -19 -10 -39 -14 -45 -4 -5 -29 -71 -55 -145 -65 -187 -64 -186 -95 -157 -14 13 -160 133 -325 267 -165 134 -333 271 -374 304 -41 34 -100 84 -130 112 -31 27 -100 85 -155 129 -134 107 -150 139 -145 304 4 117 4 117 56 197 29 43 57 93 64 109 6 17 17 143 25 280 7 138 20 356 28 485 29 449 38 631 33 644 -3 8 -4 16 -1 19 3 2 6 42 8 88 6 143 16 161 189 339 181 185 437 457 437 464 0 15 -30 1 -100 -45z",
        "M1892 8058 c-71 -112 -146 -232 -165 -268 -71 -132 -68 -93 -65 -1090 3 -895 3 -895 28 -930 63 -90 99 -101 357 -109 l213 -7 152 -77 c84 -42 187 -92 228 -112 41 -20 109 -53 150 -74 41 -21 174 -87 295 -146 121 -58 227 -111 235 -116 28 -18 165 -81 190 -88 45 -13 47 -48 10 -161 l-33 -102 -141 8 c-286 18 -317 15 -433 -39 -56 -26 -142 -69 -190 -96 -48 -26 -254 -134 -458 -239 -577 -299 -545 -281 -577 -342 -28 -52 -28 -52 -28 -814 0 -761 0 -761 24 -828 30 -85 107 -213 245 -408 119 -168 144 -201 154 -191 8 8 -30 130 -102 323 -22 59 -42 122 -45 140 -3 19 -13 51 -23 73 -16 37 -18 74 -16 430 3 592 19 1086 37 1128 19 45 20 46 646 365 524 266 473 245 590 244 58 -1 167 -6 242 -13 182 -14 232 3 243 83 2 20 50 162 123 368 25 70 23 64 24 127 1 86 2 85 -397 283 -730 362 -1024 503 -1075 515 -30 7 -119 16 -196 19 -78 3 -153 10 -168 16 -57 21 -54 -25 -76 1171 -11 559 -8 625 29 744 11 33 33 107 51 165 17 58 37 116 44 130 7 14 16 39 20 55 4 17 9 38 12 48 3 11 0 17 -9 17 -8 0 -73 -91 -145 -202z",
        "M8168 8255 c-3 -3 25 -98 63 -211 38 -113 68 -209 67 -213 0 -3 1 -8 2 -11 1 -3 3 -14 5 -25 1 -11 7 -50 13 -87 7 -44 7 -187 2 -425 -5 -197 -12 -569 -15 -828 -3 -258 -8 -478 -11 -488 -11 -35 -59 -48 -202 -53 -179 -7 -202 -12 -367 -93 -77 -38 -293 -144 -480 -235 -187 -91 -347 -171 -355 -176 -8 -6 -31 -17 -50 -26 -199 -93 -383 -190 -396 -210 -41 -62 -34 -103 73 -433 83 -254 63 -239 298 -221 322 25 326 25 512 -67 90 -44 169 -85 176 -92 13 -10 128 -70 465 -241 165 -83 289 -158 311 -186 17 -21 19 -70 27 -586 11 -676 11 -845 2 -918 -4 -30 -7 -55 -8 -55 -1 0 -3 -7 -5 -15 -6 -26 -61 -191 -104 -310 -41 -114 -46 -131 -56 -200 -6 -35 -6 -35 12 -12 10 13 35 44 55 70 55 69 237 345 285 432 28 50 45 97 52 140 15 88 15 1511 1 1562 -18 62 -54 93 -198 169 -75 39 -177 94 -227 120 -49 27 -182 97 -295 155 -113 59 -218 115 -235 125 -29 18 -269 139 -331 167 -47 22 -135 26 -302 13 -86 -7 -167 -14 -179 -17 -25 -5 -36 14 -79 141 -22 67 -23 71 -6 93 9 13 33 29 52 36 19 7 96 44 170 83 74 39 140 71 145 72 6 0 145 68 310 150 165 82 338 168 385 191 47 23 117 58 155 77 70 37 70 37 279 44 240 8 275 19 331 98 30 43 30 43 33 929 3 906 0 980 -36 1051 -59 116 -87 164 -199 334 -117 176 -132 195 -145 182z"
      ];
      function TianaIcon({ size = 20 }) {
        const renderedSize = Math.max(size, 20);
        return h(
          "svg",
          {
            width: renderedSize,
            height: renderedSize,
            viewBox: "0 0 1024 1024",
            fill: "currentColor",
            role: "img",
            "aria-label": "Tiana",
            style: { display: "block" }
          },
          h(
            "g",
            { transform: "translate(0,1024) scale(0.1,-0.1)" },
            TIANA_SPIDER_PATHS.map((d, index) => h("path", { key: index, d }))
          )
        );
      }
      const CSS_TEXT = `
      .tiana-root, .tiana-root * { box-sizing: border-box; }
      .tiana-root {
        position: relative;
        display: flex;
        height: 100%;
        min-height: 0;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
      }
      .tiana-nav {
        width: 196px;
        flex: 0 0 196px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 18px 12px;
        border-right: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-1);
        min-height: 0;
      }
      .tiana-brand { display: flex; align-items: center; gap: 10px; padding: 4px 8px 18px; }
      .tiana-brand-mark {
        width: 30px; height: 30px; border-radius: 9px;
        background: linear-gradient(135deg, #8ef2d4 0%, #46c7a5 100%);
        color: #0b1f2c; display: flex; align-items: center; justify-content: center;
        font-weight: 700; font-size: 16px;
      }
      .tiana-brand-name { font-size: 14px; line-height: 18px; font-weight: 600; }
      .tiana-brand-sub { font-size: 11px; line-height: 15px; color: var(--dsw-alias-label-secondary); }
      .tiana-nav-items { display: flex; flex-direction: column; gap: 4px; }
      .tiana-nav-grow { flex: 1 1 auto; min-height: 12px; }
      .tiana-nav-bottom { display: flex; flex-direction: column; gap: 4px; }
      .tiana-nav-item {
        display: flex; align-items: center; gap: 10px; width: 100%;
        border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 13px; line-height: 18px; padding: 9px 10px;
        border-radius: 8px; cursor: pointer; text-align: left;
      }
      .tiana-nav-item:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .tiana-nav-item.is-active { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-weight: 600; }
      .tiana-nav-item.is-active svg { color: var(--dsw-alias-brand-primary); }
      .tiana-nav-footer { padding: 2px 8px 0; font-size: 10px; color: var(--dsw-alias-label-secondary); }
      .tiana-content { flex: 1; min-width: 0; min-height: 0; overflow: hidden; }
      .tiana-content-scroll { height: 100%; overflow-y: auto; padding: 34px 36px 48px; }
      .tiana-page-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; margin-bottom: 26px; }
      .tiana-heading { min-width: 0; }
      .tiana-heading h1 { margin: 0; font-size: 30px; line-height: 38px; letter-spacing: -0.02em; font-weight: 600; }
      .tiana-subtitle { margin: 8px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
      .tiana-public-note { margin: 5px 0 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .tiana-head-actions { display: flex; align-items: center; gap: 10px; flex: 0 0 auto; padding-top: 3px; }
      .tiana-search {
        display: flex; align-items: center; gap: 8px; height: 36px; min-width: 220px;
        padding: 0 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
      }
      .tiana-search:focus-within { border-color: var(--dsw-alias-brand-primary); }
      .tiana-search input {
        border: 0; outline: 0; background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 13px; width: 100%; padding: 0; min-width: 0;
      }
      .tiana-search input::placeholder { color: var(--dsw-alias-label-secondary); }
      .tiana-btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        height: 36px; padding: 0 14px; border-radius: 8px; border: 1px solid transparent;
        font: inherit; font-size: 13px; line-height: 18px; cursor: pointer; white-space: nowrap;
      }
      .tiana-btn:focus-visible, .tiana-nav-item:focus-visible, .tiana-tab:focus-visible,
      .tiana-view-btn:focus-visible, .tiana-chip:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px;
      }
      .tiana-btn-primary { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); }
      .tiana-btn-primary:hover { opacity: 0.88; }
      .tiana-btn-ghost { border-color: var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-primary); }
      .tiana-btn-ghost:hover { background: var(--dsw-alias-bg-layer-2); }
      .tiana-btn-small { height: 30px; padding: 0 10px; font-size: 12px; }
      .tiana-tab-row {
        display: flex; align-items: center; justify-content: space-between; gap: 16px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-tabs { display: flex; align-items: center; gap: 6px; }
      .tiana-tab {
        border: 1px solid transparent; background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 13px; line-height: 18px; padding: 7px 13px; border-radius: 999px; cursor: pointer;
      }
      .tiana-tab:hover { color: var(--dsw-alias-label-primary); }
      .tiana-tab.is-active { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
      .tiana-view-toggle { display: flex; gap: 2px; padding-bottom: 8px; }
      .tiana-view-btn {
        width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center;
        border: 1px solid transparent; border-radius: 7px; background: transparent;
        color: var(--dsw-alias-label-secondary); cursor: pointer;
      }
      .tiana-view-btn:hover { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); }
      .tiana-view-btn.is-active { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .tiana-table { margin-top: 10px; }
      .tiana-table-head {
        display: grid; grid-template-columns: minmax(0, 1fr) 180px 104px; gap: 16px;
        padding: 10px 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-site-row {
        display: grid; grid-template-columns: minmax(0, 1fr) 180px 104px; gap: 16px;
        align-items: center; padding: 14px 8px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-site-row:hover { background: var(--dsw-alias-bg-layer-1); }
      .tiana-site-main { display: flex; align-items: center; gap: 16px; min-width: 0; }
      .tiana-site-open {
        display: flex; align-items: center; gap: 16px; min-width: 0;
        color: inherit; text-decoration: none;
      }
      .tiana-site-open:hover .tiana-site-title { text-decoration: underline; text-underline-offset: 3px; }
      .tiana-site-actions {
        display: flex; align-items: center; justify-content: flex-end; gap: 4px;
      }
      .tiana-icon-btn {
        width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px;
        background: transparent; color: var(--dsw-alias-label-secondary);
        cursor: pointer; text-decoration: none; flex: none;
      }
      .tiana-icon-btn:hover:not(:disabled) {
        color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2);
        background: var(--dsw-alias-bg-layer-2);
      }
      .tiana-icon-btn.is-danger:hover:not(:disabled) {
        color: var(--dsw-alias-state-error-primary);
        border-color: var(--dsw-alias-state-error-primary);
      }
      .tiana-icon-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .tiana-thumb {
        position: relative; width: 56px; height: 56px; flex: 0 0 56px;
        border-radius: 9px; overflow: hidden;
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
        background: var(--dsw-alias-bg-layer-2);
      }
      .tiana-site-image { width: 100%; height: 100%; display: block; object-fit: cover; }
      .tiana-site-initial {
        display: flex; width: 100%; height: 100%; align-items: center; justify-content: center;
        color: rgba(255, 255, 255, 0.9); font-size: 20px; font-weight: 600;
      }
      .tiana-thumb-large { width: 100%; height: 104px; flex: none; border-radius: 10px; }
      .tiana-thumb-large .tiana-site-initial { font-size: 32px; }
      .tiana-site-info { min-width: 0; }
      .tiana-site-title {
        font-size: 14px; line-height: 20px; font-weight: 500;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .tiana-site-date { margin-top: 3px; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .tiana-site-share { display: flex; align-items: center; gap: 6px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .tiana-pagination { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 18px; font-size: 12px; }
      .tiana-pagination button { min-height: 32px; }
      .tiana-pagination button:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
      .tiana-list-footer { margin: 18px 0 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .tiana-footnote { opacity: 0.8; }
      .tiana-site-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; margin-top: 18px; }
      .tiana-site-card {
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 11px;
        background: var(--dsw-alias-bg-layer-1); padding: 10px;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .tiana-site-card:hover { border-color: var(--dsw-alias-border-l2); transform: translateY(-1px); }
      .tiana-site-card-open { display: block; color: inherit; text-decoration: none; }
      .tiana-site-card-open:hover .tiana-site-card-title { text-decoration: underline; text-underline-offset: 3px; }
      .tiana-site-card-actions {
        display: flex; justify-content: flex-end; gap: 4px;
        margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-site-card-meta { display: flex; justify-content: space-between; gap: 10px; padding: 10px 2px 4px; align-items: flex-start; }
      .tiana-site-card-title { font-size: 13px; line-height: 18px; font-weight: 500; }
      .tiana-site-card-date { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .tiana-site-card-share { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
      .tiana-local-list { display: flex; flex-direction: column; margin-top: 14px; }
      .tiana-local-row {
        display: grid; grid-template-columns: 112px minmax(0, 1fr) auto;
        gap: 16px; align-items: center; padding: 14px 8px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-local-row:hover { background: var(--dsw-alias-bg-layer-1); }
      .tiana-local-thumb {
        width: 112px; height: 76px; border-radius: 9px; overflow: hidden;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-2));
        display: flex; align-items: center; justify-content: center;
      }
      .tiana-local-thumb img { width: 100%; height: 100%; display: block; object-fit: cover; }
      .tiana-local-thumb-fallback { font-size: 24px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
      .tiana-local-main { min-width: 0; }
      .tiana-local-row .tiana-local-card-head { justify-content: flex-start; gap: 8px; }
      .tiana-local-actions {
        display: flex; flex-wrap: nowrap; align-items: center; justify-content: flex-end;
        gap: 8px; max-width: none; margin-top: 0; padding-top: 0;
      }
      .tiana-local-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 12px; margin-top: 14px;
      }
      .tiana-local-card {
        display: flex; flex-direction: column; gap: 9px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1); padding: 14px;
      }
      .tiana-local-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
      .tiana-local-title { font-size: 14px; line-height: 20px; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tiana-local-status {
        flex: none; padding: 2px 7px; border-radius: 999px;
        font-size: 10px; line-height: 16px; font-weight: 500;
        border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary);
      }
      .tiana-local-status-ready { color: var(--dsw-alias-state-success-primary, #3f9d67); border-color: color-mix(in srgb, currentColor 35%, transparent); }
      .tiana-local-status-preparing { color: var(--dsw-alias-state-business-primary, #6f7cff); }
      .tiana-local-status-failed { color: var(--dsw-alias-state-error-primary, #d05b5b); }
      .tiana-local-path {
        font-family: var(--dsw-font-mono, ui-monospace, monospace);
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary);
        overflow-wrap: anywhere;
      }
      .tiana-local-meta { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
      .tiana-sandbox-switch {
        display: inline-flex; align-items: center; gap: 8px;
        font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-primary);
        cursor: pointer; user-select: none;
      }
      .tiana-sandbox-switch.is-disabled {
        opacity: 0.55; cursor: not-allowed;
      }
      .tiana-sandbox-switch-input {
        position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
        overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
      }
      .tiana-sandbox-switch-track {
        position: relative; display: inline-flex; align-items: center;
        width: 32px; height: 18px; padding: 2px; border-radius: 999px;
        background: var(--dsw-alias-bg-layer-3, rgba(127, 127, 127, 0.28));
        border: 1px solid var(--dsw-alias-border-l1);
        transition: background 0.16s ease, border-color 0.16s ease;
      }
      .tiana-sandbox-switch-thumb {
        width: 12px; height: 12px; border-radius: 50%;
        background: var(--dsw-alias-label-secondary, #888);
        transition: transform 0.16s ease, background 0.16s ease;
      }
      .tiana-sandbox-switch-input:checked + .tiana-sandbox-switch-track {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary, #46c7a5) 28%, transparent);
        border-color: var(--dsw-alias-brand-primary, #46c7a5);
      }
      .tiana-sandbox-switch-input:checked + .tiana-sandbox-switch-track .tiana-sandbox-switch-thumb {
        transform: translateX(14px);
        background: var(--dsw-alias-brand-primary, #46c7a5);
      }
      .tiana-sandbox-switch-input:focus-visible + .tiana-sandbox-switch-track {
        outline: 2px solid var(--dsw-alias-brand-primary, #46c7a5);
        outline-offset: 2px;
      }
      .tiana-sandbox-switch-label { font-weight: 500; }
      .tiana-sandbox-switch-note {
        font-size: 11px; color: var(--dsw-alias-state-warn-primary, #d99b26);
      }
      .tiana-local-sandbox-ok { color: var(--dsw-alias-state-success-primary, #3f9d67); font-weight: 500; }
      .tiana-local-sandbox-warn { color: var(--dsw-alias-state-warn-primary, #d99b26); font-weight: 500; }
      .tiana-local-warn {
        margin: 0; max-height: 52px; overflow: hidden;
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-state-warn-primary, #d99b26);
        overflow-wrap: anywhere;
      }
      .tiana-local-error {
        margin: 0; max-height: 52px; overflow: hidden;
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-state-error-primary, #d05b5b);
        overflow-wrap: anywhere;
      }
      .tiana-local-actions > .tiana-btn { min-height: 32px; white-space: nowrap; }
      .tiana-preview-tools { display: inline-flex; align-items: center; gap: 2px; padding-left: 7px; border-left: 1px solid var(--dsw-alias-border-l1); }
      .tiana-preview-tools .tiana-icon-btn { min-width: 32px; min-height: 32px; border-color: transparent; }
      .tiana-preview-tools .tiana-icon-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      @media (hover: hover) { .tiana-stop-preview:hover { color: var(--dsw-alias-state-error-primary, #c44343); background: color-mix(in srgb, currentColor 8%, transparent); } }
      @media (pointer: coarse) { .tiana-preview-tools .tiana-icon-btn { min-width: 40px; min-height: 40px; } }
      .tiana-field-hint { display: block; margin-top: 4px; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
      .tiana-duplicate {
        display: flex; flex-direction: column; gap: 8px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1); padding: 12px;
      }
      .tiana-duplicate-title { font-size: 13px; line-height: 18px; font-weight: 600; }
      .tiana-duplicate-body { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .tiana-duplicate-row {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 7px 0; border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-duplicate-info { min-width: 0; }
      .tiana-duplicate-name { font-size: 12px; line-height: 17px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tiana-duplicate-info code {
        display: block; max-width: 440px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 10px; line-height: 15px; color: var(--dsw-alias-label-tertiary);
      }
      .tiana-duplicate > button { align-self: flex-start; }
      .tiana-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 20px; }
      .tiana-chip {
        height: 28px; padding: 0 12px; border-radius: 999px;
        border: 1px solid var(--dsw-alias-border-l1); background: transparent;
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer;
      }
      .tiana-chip:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
      .tiana-chip.is-active { background: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); }
      .tiana-template-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
      .tiana-template-card {
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; overflow: hidden;
        background: var(--dsw-alias-bg-layer-1); display: flex; flex-direction: column;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .tiana-template-card:hover { border-color: var(--dsw-alias-border-l2); transform: translateY(-1px); }
      .tiana-template-cover {
        position: relative; display: block; width: 100%; aspect-ratio: 16 / 10;
        overflow: hidden; padding: 0; border: 0; font: inherit; color: inherit;
        text-align: left; cursor: pointer; background: var(--dsw-alias-bg-layer-2);
      }
      .tiana-template-cover:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
      .tiana-template-cover-img {
        width: 100%; height: 100%; object-fit: cover; display: block;
        transition: transform 0.3s ease;
      }
      .tiana-template-card:hover .tiana-template-cover-img { transform: scale(1.025); }
      .tiana-template-cover-fallback {
        position: absolute; inset: 0; padding: 14px; display: flex; align-items: flex-end;
      }
      .tiana-template-cover-fallback::after {
        content: ""; position: absolute; inset: 0;
        background-image: radial-gradient(rgba(255, 255, 255, 0.18) 1px, transparent 1px);
        background-size: 14px 14px; opacity: 0.5; pointer-events: none;
      }
      .tiana-template-mark {
        position: relative; z-index: 1; width: 46px; height: 46px; border-radius: 12px;
        background: rgba(255, 255, 255, 0.18); color: #fff; display: flex;
        align-items: center; justify-content: center; font-size: 20px; font-weight: 600;
        backdrop-filter: blur(2px);
      }
      .tiana-template-cover-badge {
        position: absolute; top: 12px; right: 12px; z-index: 1;
        padding: 3px 8px; border-radius: 999px; background: rgba(0, 0, 0, 0.22);
        color: #fff; font-size: 10px; line-height: 16px;
      }
      .tiana-template-body { padding: 14px; display: flex; flex-direction: column; gap: 9px; flex: 1; }
      .tiana-template-title {
        margin: 0; font-size: 14px; line-height: 20px; font-weight: 600;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .tiana-template-desc {
        margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary);
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
        overflow: hidden; min-height: 36px;
      }
      .tiana-template-author {
        display: flex; align-items: center; gap: 5px; min-width: 0;
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-template-author-name {
        min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-primary);
      }
      .tiana-template-official {
        flex: none; width: 15px; height: 15px; display: inline-flex;
        align-items: center; justify-content: center; border-radius: 50%;
        border: 1px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 1;
      }
      .tiana-template-tags { display: flex; flex-wrap: wrap; gap: 4px; }
      .tiana-template-tag {
        padding: 1px 6px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 15px;
      }
      .tiana-template-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; padding-top: 2px; }
      .tiana-template-installs {
        min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-template-actions { display: flex; gap: 6px; flex: none; }
      .tiana-scroll-sentinel { height: 1px; margin-top: 8px; }
      .tiana-load-more {
        display: flex; align-items: center; justify-content: center; gap: 8px;
        padding: 18px 0 4px; font-size: 12px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-load-more-error {
        display: flex; align-items: center; justify-content: center; gap: 10px;
        padding: 14px 0 4px; font-size: 12px; color: var(--dsw-alias-state-error-primary);
      }
      .tiana-list-end {
        margin: 18px 0 0; text-align: center; font-size: 11px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-dialog-backdrop {
        position: fixed; inset: 0; z-index: 1000; padding: 24px;
        display: flex; align-items: center; justify-content: center;
        background: rgba(0, 0, 0, 0.42);
      }
      .tiana-dialog {
        position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 340px;
        width: min(1120px, 100%); height: min(760px, calc(100vh - 48px));
        overflow: hidden; border-radius: 14px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-1);
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.28);
      }
      .tiana-dialog-preview {
        display: flex; flex-direction: column;
        min-width: 0; min-height: 0; background: #fff;
        border-right: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-preview-frame { display: block; flex: 1 1 auto; width: 100%; min-height: 0; border: 0; background: #fff; }
      .tiana-preview-remote-note {
        flex: none; padding: 8px 14px; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2);
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .tiana-dialog-info {
        min-width: 0; min-height: 0; overflow: auto; padding: 24px;
        display: flex; flex-direction: column; gap: 12px;
      }
      .tiana-dialog-kicker {
        font-size: 10px; line-height: 15px; letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-dialog-title { margin: 0; font-size: 19px; line-height: 27px; font-weight: 600; }
      .tiana-dialog-desc {
        margin: 0; white-space: pre-wrap; font-size: 12px; line-height: 19px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-dialog-counts {
        display: flex; flex-wrap: wrap; gap: 6px; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-dialog-actions { margin-top: auto; display: flex; flex-wrap: wrap; gap: 8px; padding-top: 16px; }
      .tiana-prompt {
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        padding: 8px 10px; font-size: 12px; line-height: 18px;
      }
      .tiana-prompt summary { cursor: pointer; color: var(--dsw-alias-label-secondary); }
      .tiana-prompt-text {
        width: 100%; min-height: 140px; margin-top: 8px; resize: vertical;
        padding: 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: 11px/17px ui-monospace, SFMono-Regular, Menlo, monospace;
      }
      .tiana-dialog-close {
        position: absolute; top: 12px; right: 12px; z-index: 3;
        width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary);
        cursor: pointer;
      }
      .tiana-dialog-close:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .tiana-fork-dialog {
        display: flex; flex-direction: column; width: min(620px, 100%);
        height: auto; max-height: calc(100vh - 48px);
      }
      .tiana-fork-body {
        display: flex; flex-direction: column; gap: 10px;
        padding: 18px; overflow: auto;
      }
      .tiana-fork-body > .tiana-auth-card { margin: 0; padding: 8px 0; max-width: none; gap: 6px; border: 0; border-radius: 0; }
      .tiana-fork-body > .tiana-auth-card .tiana-auth-icon { display: none; }
      .tiana-install-options { display: flex; align-items: stretch; gap: 10px; }
      .tiana-install-options > .tiana-install-option { flex: 1 1 0; min-inline-size: 0; overflow-wrap: anywhere; }
      .tiana-install-option {
        display: flex; flex-direction: column; gap: 10px; padding: 12px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .tiana-install-option-head > div:last-child { min-inline-size: 0; }
      .tiana-install-option-head .tiana-auth-icon { flex-shrink: 0; width: 32px; height: 32px; border-radius: 8px; }
      .tiana-install-option-head { display: flex; align-items: flex-start; gap: 8px; }
      .tiana-install-option-head h3 { margin: 0; font-size: 14px; line-height: 20px; font-weight: 600; }
      .tiana-install-option-head .tiana-auth-body { margin-top: 4px; max-width: none; text-align: left; }
      .tiana-install-option-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; }
      .tiana-install-option > .tiana-btn { margin-top: auto; }
      .tiana-install-option-actions > .tiana-btn { flex: 1; justify-content: center; }
      .tiana-install-field {
        display: flex; flex-direction: column; gap: 5px;
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-install-field input {
        height: 34px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 7px; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
      }
      .tiana-install-field input:focus { outline: 0; border-color: var(--dsw-alias-brand-primary); }
      .tiana-install-result {
        display: flex; flex-direction: column; gap: 5px; padding: 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-layer-2); font-size: 11px; line-height: 17px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-install-result code {
        word-break: break-all; font: 11px/17px ui-monospace, SFMono-Regular, Menlo, monospace;
        color: var(--dsw-alias-label-primary);
      }
      .tiana-fork-body .tiana-auth-warn { max-width: none; }
      .tiana-fork-body .tiana-auth-error {
        max-width: none; max-height: 180px; overflow: auto; white-space: pre-wrap;
      }
      .tiana-dialog-message {
        display: flex; align-items: center; justify-content: center;
        width: min(620px, 100%); height: auto; min-height: 280px; padding: 40px;
      }
      .tiana-dialog-message-body {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 10px; text-align: center; color: var(--dsw-alias-label-secondary);
      }
      @media (max-width: 900px) {
        .tiana-dialog-backdrop { padding: 12px; }
        .tiana-dialog {
          grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto;
          height: calc(100vh - 24px);
        }
        .tiana-dialog-preview { border-right: 0; border-bottom: 1px solid var(--dsw-alias-border-l1); }
        .tiana-dialog-info { max-height: 48vh; padding: 18px; }
        .tiana-fork-dialog { width: min(620px, 100%); height: auto; max-height: calc(100dvh - 24px); }
        .tiana-install-option { padding: 12px; }
        .tiana-fork-body { padding: 18px; }
      }
      @media (max-width: 540px) {
        .tiana-install-option-head { flex-direction: column; }
        .tiana-fork-body { padding: 14px; }
      }
      .tiana-empty {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        text-align: center; padding: 56px 20px; border: 1px dashed var(--dsw-alias-border-l1);
        border-radius: 12px; margin-top: 18px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-empty-icon {
        width: 40px; height: 40px; border-radius: 50%; display: flex;
        align-items: center; justify-content: center; background: var(--dsw-alias-bg-layer-1);
        margin-bottom: 10px;
      }
      .tiana-empty-title { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-primary); }
      .tiana-empty-hint { margin-top: 4px; font-size: 12px; }
      .tiana-notice {
        display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
        margin: 18px 0 0; padding: 10px 12px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px;
      }
      .tiana-notice button {
        border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        cursor: pointer; padding: 2px; display: inline-flex;
      }
      .tiana-notice button:hover { color: var(--dsw-alias-label-primary); }
      .tiana-visually-hidden {
        position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
        overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
      }
      .tiana-account {
        display: flex; flex-direction: column; gap: 6px; padding: 10px 8px 8px;
        border-top: 1px solid var(--dsw-alias-border-l1);
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-account-head { display: flex; align-items: center; gap: 8px; min-width: 0; }
      .tiana-account-action { margin-left: auto; }
      .tiana-account-login {
        display: inline-flex; align-items: center; justify-content: center;
        width: 100%; height: 28px; padding: 0 10px; border-radius: 7px;
        border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
        font-weight: 600; cursor: pointer; white-space: nowrap;
      }
      .tiana-account-login:hover { background: var(--dsw-alias-bg-layer-2); }
      .tiana-account-login:disabled { opacity: 0.6; cursor: default; }
      .tiana-account-settings {
        display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;
        padding: 2px 0; color: var(--dsw-alias-label-secondary);
        font-size: 11px; text-decoration: none;
      }
      .tiana-account-settings:hover { color: var(--dsw-alias-label-primary); }
      .tiana-space-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .tiana-space-label { flex: none; font-size: 10px; color: var(--dsw-alias-label-secondary); }
      .tiana-space-static { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .tiana-space-picker { position: relative; flex: 1; min-width: 0; }
      .tiana-space-trigger {
        width: 100%; height: 28px; padding: 0 7px;
        display: flex; align-items: center; gap: 6px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 11px;
        cursor: pointer; text-align: left;
      }
      .tiana-space-trigger:hover { background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2)); }
      .tiana-space-trigger:disabled { opacity: 0.65; cursor: default; }
      .tiana-space-trigger-name {
        flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .tiana-space-menu {
        position: absolute; left: 0; right: 0; bottom: calc(100% + 6px); z-index: 30;
        padding: 5px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
      }
      .tiana-space-option {
        display: flex; align-items: center; gap: 6px; width: 100%;
        padding: 7px 8px; border: 0; border-radius: 7px; background: transparent;
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11px;
        text-align: left; cursor: pointer;
      }
      .tiana-space-option:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .tiana-space-option.is-current { color: var(--dsw-alias-label-primary); font-weight: 600; }
      .tiana-space-option-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tiana-space-option-meta { color: var(--dsw-alias-label-secondary); font-size: 9px; }
      .tiana-space-status { flex: none; font-size: 10px; color: var(--dsw-alias-label-secondary); }
      .tiana-space-error { font-size: 10px; line-height: 14px; color: var(--dsw-alias-state-error-primary, #d05b5b); }
      .tiana-account-error {
        margin: 0; font-size: 10px; line-height: 14px;
        color: var(--dsw-alias-state-error-primary, #d05b5b);
        word-break: break-word;
      }
      .tiana-bootstrap-mask {
        position: absolute; inset: 0; z-index: 40;
        display: flex; align-items: center; justify-content: center;
        padding: 16px;
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 82%, transparent);
        backdrop-filter: blur(4px);
      }
      .tiana-bootstrap-card {
        width: calc(100% - 32px); max-width: 440px; max-height: calc(100% - 32px); padding: 24px;
        overflow-y: auto;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
        background: var(--dsw-alias-bg-layer-1);
        box-shadow: 0 18px 48px rgba(0, 0, 0, 0.22);
        display: flex; flex-direction: column; gap: 18px;
      }
      .tiana-bootstrap-head { display: flex; align-items: flex-start; gap: 12px; }
      .tiana-bootstrap-icon {
        width: 40px; height: 40px; border-radius: 11px; flex: none;
        display: flex; align-items: center; justify-content: center;
        background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary);
      }
      .tiana-bootstrap-icon.is-error { color: var(--dsw-alias-state-error-primary, #d05b5b); }
      .tiana-bootstrap-heading { min-width: 0; }
      .tiana-bootstrap-title { margin: 0; font-size: 16px; line-height: 22px; font-weight: 600; }
      .tiana-bootstrap-subtitle {
        margin: 4px 0 0; font-size: 12px; line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-bootstrap-steps {
        list-style: none; margin: 0; padding: 0;
        display: flex; flex-direction: column; gap: 10px;
      }
      .tiana-bootstrap-step {
        display: flex; align-items: flex-start; gap: 10px;
        padding: 10px 12px; border-radius: 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-base);
      }
      .tiana-bootstrap-step.is-running { border-color: var(--dsw-alias-brand-primary); }
      .tiana-bootstrap-step.is-error { border-color: var(--dsw-alias-state-error-primary, #d05b5b); }
      .tiana-bootstrap-indicator {
        width: 20px; height: 20px; border-radius: 50%; flex: none;
        display: inline-flex; align-items: center; justify-content: center;
        margin-top: 1px;
        background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
      }
      .tiana-bootstrap-indicator.is-running { background: transparent; color: var(--dsw-alias-brand-primary); }
      .tiana-bootstrap-indicator.is-done {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
        color: var(--dsw-alias-brand-primary);
      }
      .tiana-bootstrap-indicator.is-error {
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d05b5b) 14%, transparent);
        color: var(--dsw-alias-state-error-primary, #d05b5b);
      }
      .tiana-bootstrap-dot {
        width: 6px; height: 6px; border-radius: 50%;
        background: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
      }
      .tiana-bootstrap-step-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
      .tiana-bootstrap-step-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .tiana-bootstrap-step-name { font-size: 13px; line-height: 18px; font-weight: 500; }
      .tiana-bootstrap-badge {
        flex: none; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-bootstrap-badge.is-running { color: var(--dsw-alias-brand-primary); font-weight: 600; }
      .tiana-bootstrap-badge.is-done { color: var(--dsw-alias-brand-primary); }
      .tiana-bootstrap-badge.is-error { color: var(--dsw-alias-state-error-primary, #d05b5b); font-weight: 600; }
      .tiana-bootstrap-step-detail {
        font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary);
        word-break: break-word;
      }
      .tiana-bootstrap-error-box {
        display: flex; flex-direction: column; gap: 10px;
        padding: 12px; border-radius: 10px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d05b5b) 40%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d05b5b) 8%, transparent);
      }
      .tiana-bootstrap-error-text {
        height: 96px;
        overflow-y: auto;
        padding: 8px 10px;
        border-radius: 7px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d05b5b) 24%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent);
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 11px; line-height: 16px;
        white-space: pre-wrap;
        color: var(--dsw-alias-state-error-primary, #d05b5b);
        word-break: break-word;
        scrollbar-width: thin;
      }
      .tiana-bootstrap-registry-field {
        display: flex; flex-direction: column; gap: 6px;
        padding-top: 8px;
        border-top: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 80%, transparent);
      }
      .tiana-bootstrap-registry-label {
        font-size: 11px; line-height: 16px; font-weight: 500;
        color: var(--dsw-alias-label-primary);
      }
      .tiana-bootstrap-input {
        width: 100%; box-sizing: border-box; height: 32px; padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px;
      }
      .tiana-bootstrap-input::placeholder { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); }
      .tiana-bootstrap-input:focus { outline: 0; border-color: var(--dsw-alias-brand-primary); }
      .tiana-bootstrap-input[aria-invalid="true"] { border-color: var(--dsw-alias-state-error-primary, #d05b5b); }
      .tiana-bootstrap-input:disabled { opacity: 0.6; cursor: not-allowed; }
      .tiana-bootstrap-hint {
        font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-bootstrap-field-error {
        font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-state-error-primary, #d05b5b);
        word-break: break-word;
      }
      .tiana-bootstrap-actions {
        display: flex; justify-content: flex-end; margin-top: 4px;
      }
      .tiana-bootstrap-retry { align-self: flex-end; }
      .tiana-account-dot {
        width: 6px; height: 6px; border-radius: 50%; flex: none;
        background: var(--dsw-alias-state-idle-primary);
      }
      .tiana-account-dot.is-on { background: var(--dsw-alias-state-success-primary); }
      .tiana-account-label {
        flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .tiana-account-action {
        border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 11px; cursor: pointer; padding: 2px;
      }
      .tiana-account-action:hover { color: var(--dsw-alias-label-primary); }
      .tiana-auth-card {
        position: relative;
        max-width: 560px; margin: 20px auto 0; padding: 30px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
        background: var(--dsw-alias-bg-layer-1); text-align: center;
        display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .tiana-auth-close {
        position: absolute; top: 10px; right: 10px; width: 26px; height: 26px;
        display: inline-flex; align-items: center; justify-content: center;
        border: 0; border-radius: 6px; background: transparent;
        color: var(--dsw-alias-label-secondary); cursor: pointer;
      }
      .tiana-auth-close:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .tiana-login-prompt { margin: 0 0 18px; }
      .tiana-login-prompt .tiana-auth-card { margin-top: 0; }
      .tiana-auth-icon {
        width: 46px; height: 46px; border-radius: 13px; display: flex;
        align-items: center; justify-content: center;
        background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary);
      }
      .tiana-auth-title { margin: 2px 0 0; font-size: 18px; line-height: 26px; font-weight: 600; }
      .tiana-auth-body {
        margin: 0; max-width: 440px; font-size: 13px; line-height: 20px;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-auth-note { margin: 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .tiana-auth-link {
        width: 100%; max-width: 460px; padding: 10px 12px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
        background: var(--dsw-alias-bg-base); text-align: left;
      }
      .tiana-auth-link code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary);
        word-break: break-all;
      }
      .tiana-auth-actions { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
      .tiana-auth-waiting {
        display: flex; align-items: center; gap: 8px;
        font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary);
      }
      .tiana-auth-error {
        width: 100%; max-width: 460px; padding: 8px 10px;
        border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 8px;
        color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px;
        text-align: left;
      }
      .tiana-auth-warn {
        width: 100%; max-width: 460px; padding: 8px 10px;
        border: 1px solid var(--dsw-alias-state-warn-primary); border-radius: 8px;
        color: var(--dsw-alias-state-warn-primary); font-size: 12px; line-height: 18px;
        text-align: left;
      }
      .tiana-auth-link code { cursor: text; user-select: all; }
      .tiana-state {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 10px; padding: 54px 20px; text-align: center;
        color: var(--dsw-alias-label-secondary);
      }
      .tiana-state-title { font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); }
      .tiana-state-body { font-size: 12px; line-height: 18px; max-width: 420px; }
      .tiana-spinner {
        width: 14px; height: 14px; border-radius: 50%; flex: none;
        border: 2px solid var(--dsw-alias-border-l1);
        border-top-color: var(--dsw-alias-brand-primary);
        animation: tiana-spin 0.8s linear infinite;
      }
      .tiana-search.is-disabled { opacity: 0.55; }
      .tiana-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      @keyframes tiana-spin { to { transform: rotate(360deg); } }
      @media (max-width: 760px) {
        .tiana-root { flex-direction: column; }
        .tiana-nav {
          width: auto; flex: 0 0 auto; flex-direction: row; align-items: center;
          padding: 8px 12px; border-right: 0; border-bottom: 1px solid var(--dsw-alias-border-l1);
        }
        .tiana-brand { padding: 0 8px 0 0; }
        .tiana-brand-mark { width: 26px; height: 26px; font-size: 14px; }
        .tiana-brand-sub { display: none; }
        .tiana-nav-items { flex-direction: row; }
        .tiana-nav-item { width: auto; }
        .tiana-nav-footer { display: none; }
        .tiana-account { display: none; }
        .tiana-nav:has(.has-spaces) { flex-wrap: wrap; }
        .tiana-nav-bottom:has(.has-spaces) { flex-basis: 100%; }
        .tiana-account.has-spaces { display: block; padding-top: 8px; }
        .tiana-account.has-spaces .tiana-space-menu { bottom: auto; top: calc(100% + 6px); max-height: 40dvh; overflow: auto; }
        .tiana-content-scroll { padding: 22px 18px 36px; }
        .tiana-page-head { flex-direction: column; gap: 16px; }
        .tiana-head-actions { width: 100%; }
        .tiana-search { flex: 1; min-width: 0; }
        .tiana-table-head { display: none; }
        .tiana-local-row { grid-template-columns: 72px minmax(0, 1fr); gap: 10px; align-items: start; }
        .tiana-local-thumb { width: 72px; height: 56px; }
        .tiana-local-actions { grid-column: 1 / -1; justify-content: flex-start; max-width: none; padding-left: 0; }
        .tiana-site-row { grid-template-columns: minmax(0, 1fr); gap: 8px; }
        .tiana-site-share,
        .tiana-site-actions { padding-left: 92px; }
        .tiana-site-actions { justify-content: flex-start; }
      }
    `;
      return {
        inject: ["slots", "locale"],
        apply(ctx) {
          ctx.effect(() => ctx.locale.register(NS, { en, zh }), "tiana:locale");
          getActiveLocale = () => {
            try {
              const active = ctx.locale?.getLocale?.()?.active;
              if (typeof active === "string" && active.length > 0) return active;
            } catch {
            }
            return typeof navigator !== "undefined" && typeof navigator.language === "string" ? navigator.language : "en";
          };
          const t = ctx.locale.bind(NS);
          const openSession = (sessionId) => {
            try {
              const uiWorkspace = ctx.get("uiWorkspace");
              if (uiWorkspace === void 0 || typeof uiWorkspace.openSession !== "function") return false;
              uiWorkspace.openSession(sessionId);
              return true;
            } catch {
              return false;
            }
          };
          ctx.slots.inject(
            "main",
            () => ctx.slots.register(
              {
                name: "main",
                key: PANEL_ID,
                locale: NS
              },
              (props) => h(TianaPanel, { ...props, onOpenSession: openSession })
            )
          );
          ctx.slots.inject(
            "conversation.input.overlay",
            () => ctx.slots.register(
              {
                name: "conversation.input.overlay",
                id: "tiana-install-complete",
                order: 10
              },
              (props) => h(TianaInstallComplete, { ...props, t })
            )
          );
          ctx.slots.inject(
            "conversation.session.header.actions",
            () => ctx.slots.register(
              {
                name: "conversation.session.header.actions",
                id: "tiana-preview",
                order: 10
              },
              (props) => h(TianaConversationPreview, { ...props, t })
            )
          );
          ctx.slots.inject(
            "sidebar.panellist",
            () => ctx.slots.register(
              {
                name: "sidebar.panellist",
                id: PANEL_ID,
                order: 12,
                locale: NS,
                label: () => t("panel")
              },
              TianaIcon
            )
          );
        }
      };
    }
  });
})();
