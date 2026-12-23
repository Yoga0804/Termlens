/* TermLens 本地基础词典。可继续按此结构扩展。 */
window.TL_DICT = {
  "扩散模型": { cat: "生成式 AI", def: "通过逐步向数据加入噪声，再学习反向去噪来生成新样本的生成模型。Stable Diffusion 等图像生成系统采用了这一思路。" },
  "生成对抗网络": { cat: "生成式 AI", def: "GAN 由生成器与判别器组成：生成器尝试造出逼真样本，判别器尝试区分真假，二者在对抗训练中共同改进。" },
  "迁移学习": { cat: "机器学习", def: "将在一个任务或数据集上学到的表示迁移到另一个相关任务，常见做法是先预训练再微调。" },
  "随机森林": { cat: "机器学习", def: "通过对多棵决策树进行集成投票或平均来完成预测的算法，常用于表格数据分类与回归。" },
  "支持向量机": { cat: "机器学习", def: "通过寻找间隔较大的决策边界进行分类的监督学习方法，也可以借助核函数处理非线性边界。" },
  "贝叶斯定理": { cat: "数学 · 概率", def: "根据先验概率与观测到的证据更新事件概率的规则：P(A|B)=P(B|A)P(A)/P(B)。" },
  "马尔可夫链": { cat: "数学 · 概率", def: "一种随机过程，其下一状态在给定当前状态后与更早历史条件独立，是许多采样算法的基础。" },
  "傅里叶变换": { cat: "数学 · 信号", def: "把信号表示为不同频率的周期成分，用于分析信号包含哪些频率以及各自的强弱。" },
  "余弦相似度": { cat: "数据科学", def: "通过两个向量夹角的余弦值衡量方向相似度，常用于文本向量检索。" },
  "向量数据库": { cat: "数据科学", def: "面向向量存储与相似度搜索设计的数据系统，常作为语义检索或 RAG 应用的检索组件。" },
  "知识图谱": { cat: "数据科学", def: "以实体为节点、关系为边组织结构化知识的数据表示，支持关系查询与多跳探索。" },
  "图神经网络": { cat: "深度学习", def: "在图结构数据上进行表示学习的神经网络，通常通过邻居之间反复传递和聚合信息更新节点表示。" },
  "强化学习": { cat: "机器学习", def: "智能体通过行动与环境交互，并依据奖励信号学习策略的一类机器学习方法。" },
  "过拟合": { cat: "机器学习", def: "模型过度贴合训练样本中的细节或噪声，导致在未见数据上的表现变差。" },
  "欠拟合": { cat: "机器学习", def: "模型过于简单或训练不足，连训练数据中的主要规律也没有学好。" },
  "正则化": { cat: "机器学习", def: "通过限制模型复杂度或改变训练目标来降低过拟合风险的一组方法，例如 L1、L2 正则化与 Dropout。" },
  "交叉熵": { cat: "数学 · 信息论", def: "衡量目标概率分布与模型预测分布差异的常用函数，广泛用于分类模型训练。" },
  "梯度下降": { cat: "数学 · 优化", def: "沿目标函数梯度的反方向逐步更新参数，以降低损失值的优化方法。" },
  "反向传播": { cat: "深度学习", def: "利用链式法则从网络输出向前计算各参数梯度的算法，是训练神经网络的核心方法。" },
  "卷积神经网络": { cat: "深度学习", def: "利用局部卷积核提取空间特征的神经网络结构，常用于图像、视频和其他网格状数据。" },
  "残差网络": { cat: "深度学习", def: "通过跳跃连接让网络学习输入到输出之间的残差变化，帮助训练较深的神经网络。" },
  "强化学习人类反馈": { cat: "大模型 · 对齐", def: "利用人类偏好反馈训练奖励模型，再优化模型回答的一类对齐方法，英文简称 RLHF。" },
  "提示工程": { cat: "大模型", def: "通过组织任务说明、上下文和示例来引导语言模型生成更符合预期结果的实践方法。" },
  "思维链": { cat: "大模型", def: "让模型以分步骤方式处理复杂问题的一种提示与输出形式；步骤内容仍需核验，不能自动视为正确证明。" },
  "微调": { cat: "大模型", def: "在预训练模型基础上继续使用特定数据训练，使模型适应目标领域或任务的方法。" },
  "分词器": { cat: "自然语言处理", def: "将文本拆分为模型可处理 token 的组件；一个 token 可以是字符、词或子词片段。" },
  "词频逆文档频率": { cat: "信息检索", def: "TF-IDF 结合词语在单篇文档中的频率与其在文档集合中的普遍程度，为检索和文本分析提供权重。" },
  "BM25": { cat: "信息检索", def: "经典的关键词相关性排序算法，综合词频、文档长度和查询词稀有程度进行打分。" },
  "应用程序编程接口": { cat: "软件工程", def: "API 是软件组件之间约定请求、数据与响应方式的接口。" },
  "容器": { cat: "软件工程", def: "将应用及其运行环境隔离打包的一种方式，常用于一致地运行和部署软件。" }
};

/* 本地编辑资料：基础释义与教学类比，不随网络状态变化。
 * timeline 为预置教学节点；出处见 docs/数据与来源.md，AI 不得将其伪称实时检索结果。 */
Object.assign(window.TL_DICT, {
  'Transformer': {
    cat: '深度学习 · 架构', aliases: ['transformer', '变换器'], query: 'Attention Is All You Need transformer',
    def: '一种主要依靠注意力机制处理序列的神经网络架构。它让每个位置参考其他位置的信息，帮助模型理解词与词的联系；原始结构包含编码器和解码器。',
    analogy: '读一句话像开一次讨论会：每个词先听其他词发言，再决定哪些信息对自己最有帮助。',
    related: ['注意力机制', '自注意力', '位置编码', 'BERT', 'GPT'],
    timeline: [{year:'2017',event:'《Attention Is All You Need》提出 Transformer 架构。'},{year:'2018',event:'BERT 展示双向 Transformer 编码器的预训练效果。'},{year:'2020',event:'GPT-3 展示更大规模自回归语言模型的少样本学习能力。'}]
  },
  '注意力机制': {
    cat: '深度学习 · 机制', aliases: ['Attention', 'attention mechanism'], query: 'neural machine translation attention',
    def: '根据当前处理目标，为输入信息分配不同权重的方法。权重较高的信息会更明显地影响输出，但注意力权重不能直接等同于可靠的因果解释。',
    analogy: '在嘈杂的教室里听老师讲话：你会把更多注意力分给与当前问题有关的声音。',
    related: ['自注意力', 'Transformer', '编码器', '解码器'],
    timeline: [{year:'2014',event:'Bahdanau 等人的神经机器翻译工作使用对齐与注意力机制。'},{year:'2017',event:'Transformer 以注意力为核心构建序列模型。'}]
  },
  '自注意力': {
    cat: '深度学习 · 机制', aliases: ['Self-Attention','self attention','自注意力机制'], query: 'self attention transformer',
    def: '在同一序列内部计算不同位置之间联系的注意力机制。每个位置生成 Query、Key、Value，通过匹配 Query 与 Key 决定如何汇总 Value。',
    analogy: '理解“它”指谁时，回看同一句里的其他词，找到最相关的对象。',
    related: ['注意力机制','多头注意力','Transformer','位置编码'],
    timeline: [{year:'2017',event:'Transformer 将多头自注意力作为主要构件。'}]
  },
  '多头注意力': {cat:'深度学习 · 机制',aliases:['Multi-Head Attention','multihead attention'],def:'并行计算多组注意力，再合并结果。各组可以在不同的表示空间中学习序列之间的联系。',analogy:'几位读者分别关注语法、指代和语义，再合起来理解文章。',related:['自注意力','Transformer']},
  '位置编码': {cat:'深度学习',aliases:['Positional Encoding','position embedding'],def:'向序列模型提供位置或相对距离信息的方法，帮助区分同一组词的不同排列顺序。',analogy:'给散开的书页标上页码，才能知道叙述顺序。',related:['Transformer','自注意力']},
  '大语言模型': {cat:'大模型',aliases:['LLM','Large Language Model','大模型'],def:'在大量文本上训练的语言模型，通常通过预测 token 学习语言模式。它能生成与理解文本，也可能产生听起来合理的错误。',analogy:'读过很多材料的写作助手，能组织语言，但给出的事实仍需查证。',related:['Transformer','GPT','预训练','幻觉','RAG']},
  'RAG': {
    cat:'大模型 · 检索',aliases:['检索增强生成','Retrieval-Augmented Generation'],query:'Retrieval Augmented Generation knowledge intensive NLP Lewis',
    def:'先检索与问题相关的资料，再将资料连同问题交给生成模型的方法。资料质量、检索召回与回答核验共同影响效果，接入检索并不能保证回答正确。',
    analogy:'开卷考试：先翻书找材料，再组织答案，并标明材料来自哪一页。',related:['向量数据库','文本嵌入','BM25','大语言模型'],
    timeline:[{year:'2020',event:'Lewis 等人提出面向知识密集型 NLP 任务的 RAG 方法。'}]
  },
  '文本嵌入': {cat:'自然语言处理',aliases:['Embedding','Embeddings','Text Embedding','嵌入向量','词向量'],query:'text embeddings semantic similarity',def:'将文本映射为数值向量，使意义相近的文本在向量空间中更接近。向量相似反映模型学到的关联，不是事实正确率。',analogy:'给每段话一个“语义坐标”，可以按距离寻找主题接近的内容。',related:['余弦相似度','向量数据库','RAG','BERT']},
  'BERT': {cat:'自然语言处理',aliases:['Bidirectional Encoder Representations from Transformers'],query:'BERT pre training deep bidirectional transformers language understanding',def:'使用双向 Transformer 编码器的预训练语言模型。训练时包含预测被遮蔽 token 的任务，适合提取上下文相关的文本表示。',analogy:'做填空题时同时参考空格前后的句子来判断答案。',related:['Transformer','预训练','文本嵌入'],timeline:[{year:'2018',event:'Devlin 等人发布 BERT 论文预印本。'},{year:'2019',event:'BERT 论文发表于 NAACL-HLT。'}]},
  'GPT': {cat:'大模型',aliases:['Generative Pre-trained Transformer'],query:'language models few shot learners GPT',def:'一类基于 Transformer 解码器的生成式预训练语言模型，通常根据已有 token 预测下一个 token，逐步生成文本。',analogy:'根据已经写好的句子接着写下一个片段，反复完成一篇文章。',related:['Transformer','大语言模型','预训练','分词器'],timeline:[{year:'2018',event:'早期 GPT 工作展示生成式预训练与下游任务微调。'},{year:'2020',event:'GPT-3 论文讨论语言模型的少样本学习。'}]},
  'LoRA': {cat:'大模型 · 训练',aliases:['低秩适应','Low-Rank Adaptation'],query:'LoRA low rank adaptation large language models',def:'冻结原模型的大部分参数，训练低秩矩阵来表示权重更新的参数高效微调方法，可以减少需要训练和保存的参数量。',analogy:'保留整本教材，只增加一小册适配目标课程的补充笔记。',related:['微调','预训练','大语言模型'],timeline:[{year:'2021',event:'Hu 等人发布 LoRA 论文预印本。'},{year:'2022',event:'LoRA 论文发表于 ICLR。'}]},
  'MoE': {cat:'大模型 · 架构',aliases:['混合专家','Mixture of Experts'],query:'sparsely gated mixture of experts neural networks',def:'由多个专家子网络与路由机制构成的模型结构。常见稀疏 MoE 为每个 token 只选择部分专家参与计算，以扩展参数容量。',analogy:'医院分诊台把不同病人送到不同专科，而不是让所有医生同时诊断。',related:['大语言模型','Transformer']},
  '预训练': {cat:'深度学习 · 训练',aliases:['Pre-training','Pretraining'],def:'先用大规模通用数据学习可迁移的模型表示，再用于特定任务的训练阶段。',analogy:'先接受通识教育，再学习某个职业的专业技能。',related:['微调','迁移学习','大语言模型']},
  '编码器': {cat:'深度学习 · 架构',aliases:['Encoder'],def:'将输入数据转换为便于模型后续处理的内部表示的组件。不同模型中表示形式与训练目标可能不同。',analogy:'把原始材料整理成信息摘要，交给后续模块使用。',related:['解码器','Transformer','BERT']},
  '解码器': {cat:'深度学习 · 架构',aliases:['Decoder'],def:'根据已有表示或前文生成输出的模型组件。自回归语言模型的解码器逐步生成后续 token。',analogy:'依据提纲和已经写好的内容，一步步补全文本。',related:['编码器','Transformer','GPT']},
  '循环神经网络': {cat:'深度学习 · 架构',aliases:['RNN','Recurrent Neural Network'],def:'逐步处理序列，并将前一步状态传递到后一步的神经网络结构，可用于时间序列与文本建模。',analogy:'边读边记笔记，每读一个词就更新手里的记录。',related:['Transformer','长短期记忆网络']},
  '长短期记忆网络': {cat:'深度学习 · 架构',aliases:['LSTM','Long Short-Term Memory'],def:'带有门控与记忆单元的循环神经网络，设计目标是改善长序列信息与梯度的传递。',analogy:'给记事本加上“保留、遗忘、读取”的开关。',related:['循环神经网络','Transformer']},
  '幻觉': {cat:'大模型 · 可靠性',aliases:['Hallucination','模型幻觉'],def:'模型生成缺乏依据、与事实不符或与给定材料矛盾的内容的现象。流畅表达和具体引用格式都不能替代事实核验。',analogy:'回答者自信地补上自己不知道的细节。',related:['大语言模型','RAG']}
});
const tlExtras = {
  '扩散模型': {aliases:['Diffusion Model','Diffusion'],analogy:'先把照片逐渐打散成噪点，再学习一点点擦掉噪点来画图。',related:['生成对抗网络','深度学习']},
  '生成对抗网络': {aliases:['GAN','Generative Adversarial Network'],analogy:'仿制者与鉴定师互相较量：一个努力造真，一个努力辨假。',related:['扩散模型','深度学习']},
  '过拟合': {aliases:['Overfitting'],analogy:'背熟练习题答案，题目换个问法就不会做了。',related:['正则化','欠拟合','交叉验证']},
  '欠拟合': {aliases:['Underfitting'],analogy:'只学了几条简单口诀，连练习题也解释不全。',related:['过拟合','梯度下降']},
  '正则化': {aliases:['Regularization'],analogy:'给解题方法加约束，避免为了迎合个别题目把规则弄得太复杂。',related:['过拟合','微调']},
  '反向传播': {aliases:['Backpropagation','Back-propagation'],analogy:'从最终误差往前追，逐层算清每个参数该调整多少。',related:['梯度下降','交叉熵']},
  '梯度下降': {aliases:['Gradient Descent'],analogy:'在山坡上沿着当前最陡的下坡方向，一小步一小步走向低处。',related:['反向传播','正则化']},
  '微调': {aliases:['Fine-tuning','Fine tuning','Finetuning'],analogy:'已经学会通用驾驶，再为某类车型做专项练习。',related:['预训练','LoRA','迁移学习']},
  '强化学习人类反馈': {aliases:['RLHF','基于人类反馈的强化学习','人类反馈强化学习'],analogy:'先用人的偏好评价建立评分标准，再让模型练习获得更高评价的回答。',related:['强化学习','大语言模型','微调'],query:'training language models human feedback'},
  '余弦相似度': {aliases:['Cosine Similarity'],analogy:'比较两支箭头指向是否接近，主要看方向而不是长度。',related:['文本嵌入','向量数据库']},
  '分词器': {aliases:['Tokenizer','Token','Tokenization'],analogy:'把句子切成模型词表能识别的小积木。',related:['大语言模型','GPT']},
  '向量数据库': {aliases:['Vector Database'],analogy:'按语义坐标整理资料的索引柜。',related:['文本嵌入','余弦相似度','RAG']},
  '知识图谱': {aliases:['Knowledge Graph'],related:['图神经网络','RAG'],analogy:'把人物、事物和它们之间的联系画成可查询的关系网。'},
  '提示工程': {aliases:['Prompt Engineering'],related:['大语言模型','思维链'],analogy:'给助教写清任务、背景、示例和交付要求。'},
  '思维链': {aliases:['CoT','Chain of Thought'],related:['提示工程','大语言模型'],analogy:'将难题拆成若干中间步骤，每一步仍要检查。'},
  '卷积神经网络': {aliases:['CNN','Convolutional Neural Network'],related:['残差网络','深度学习']},
  '残差网络': {aliases:['ResNet','Residual Network'],related:['卷积神经网络','反向传播']},
  '图神经网络': {aliases:['GNN','Graph Neural Network'],related:['知识图谱','文本嵌入']},
  '应用程序编程接口': {aliases:['API'],related:['容器']},
  '词频逆文档频率': {aliases:['TF-IDF'],related:['BM25','RAG']}
};
for (const [name, data] of Object.entries(tlExtras)) Object.assign(window.TL_DICT[name], data);
window.TL_DICT['交叉验证'] = {cat:'机器学习',aliases:['Cross-validation'],def:'将数据划分为若干子集，轮流用于训练与验证，评估模型对不同样本划分的稳定性。',analogy:'多次换一组练习题和测验题，检查表现是否稳定。',related:['过拟合','正则化']};
window.TL_DICT['深度学习'] = {cat:'机器学习',aliases:['Deep Learning'],def:'使用多层神经网络从数据中学习表示和预测规则的机器学习方法。',analogy:'逐层从笔画识别字形，再从字形理解含义。',related:['反向传播','Transformer','卷积神经网络']};
const tlTerm = (cat, def, aliases = [], analogy = '', related = []) => ({cat, def, aliases, ...(analogy ? {analogy} : {}), ...(related.length ? {related} : {})});
Object.assign(window.TL_DICT, {
  '准确率': tlTerm('统计 · 评价指标','所有预测中预测正确的比例。类别很不均衡时，高准确率仍可能掩盖少数类几乎识别不出的情况。',['Accuracy'],'像一百道题答对了多少题。',['精确率','召回率','F1 分数']),
  '精确率': tlTerm('统计 · 评价指标','被模型判为正类的样本中，真正属于正类的比例。假阳性代价较高时常关注精确率。',['Precision'],'模型说“找到了”的结果里，有多少是真的。',['召回率','F1 分数','准确率']),
  '召回率': tlTerm('统计 · 评价指标','所有真实正类样本中，被模型找出来的比例，也叫灵敏度。漏检代价较高时常关注召回率。',['Recall','Sensitivity','灵敏度'],'所有真正要找的人里，找回了多少。',['精确率','F1 分数','特异度']),
  'F1 分数': tlTerm('统计 · 评价指标','精确率和召回率的调和平均。当两者都重要时，F1 可提供单一概括，但不包含真负例信息。',['F1 score','F1'],'同时重视“找得准”和“找得全”的综合分。',['精确率','召回率','准确率']),
  '特异度': tlTerm('统计 · 评价指标','真实负类中被正确识别为负类的比例，也称真负率。',['Specificity','真负率'],'所有不符合条件的人中，正确排除了多少。',['召回率','精确率']),
  'ROC 曲线': tlTerm('统计 · 评价指标','在不同分类阈值下，以假阳性率为横轴、真阳性率为纵轴绘制的曲线，用于观察二分类器的区分能力。',['Receiver Operating Characteristic','ROC curve'],'调节判断门槛时，对比漏掉与误报的变化。',['AUC','阈值']),
  'AUC': tlTerm('统计 · 评价指标','ROC 曲线下的面积，常概括模型将随机正例排在随机负例前面的能力。类别比例悬殊时还应检查 PR 曲线。',['AUROC','ROC-AUC'],'随机抽一正一负，模型把正例排前面的可能性。',['ROC 曲线','精确率','召回率']),
  '混淆矩阵': tlTerm('统计 · 评价指标','按真实类别和预测类别汇总样本数的表，通常包括真阳性、假阳性、真阴性和假阴性。',['Confusion Matrix'],'把找对、误报、漏报分别记账。',['精确率','召回率']),
  '训练集': tlTerm('机器学习 · 实验方法','用于调整模型参数、让模型学习数据规律的数据子集。',['Training Set'],'学习时用的练习题。',['验证集','测试集','数据泄漏']),
  '验证集': tlTerm('机器学习 · 实验方法','训练过程中用于选模型、调超参数或决定停止时机的数据集；反复依据验证集调参也会造成对它过拟合。',['Validation Set','开发集'],'训练过程中的模拟测验，用来选学习方案。',['训练集','测试集','超参数']),
  '测试集': tlTerm('机器学习 · 实验方法','模型和分析方案确定后用于最终评估的数据集。若根据测试结果反复改方案，测试集就不再是独立的最终检查。',['Test Set','留出集'],'最后才揭晓答案的考试题。',['训练集','验证集','数据泄漏']),
  '数据泄漏': tlTerm('机器学习 · 实验偏差','训练或模型选择时意外获得了按设计不应可用的信息，导致评估结果过于乐观。',['Data Leakage','信息泄漏'],'考试前偷看到了答案，成绩就不能代表真实水平。',['训练集','测试集','过拟合']),
  '基线模型': tlTerm('机器学习 · 实验方法','用于比较的简单方法或已有系统。新方法应在一致的数据、预算和评估规则下与基线比较。',['Baseline','基准方法'],'先测一个简单解法，才知道复杂方法是否真的带来提升。',['消融实验','基准测试']),
  '消融实验': tlTerm('机器学习 · 实验方法','逐一移除或替换系统中的组件，观察结果如何变化，用于分析组件与整体表现的关系；单次消融不总能证明机制。',['Ablation Study','消融研究'],'拆掉一个零件，再检查机器表现变化。',['基线模型','对照组']),
  '基准测试': tlTerm('机器学习 · 实验方法','在规定数据、任务和指标上比较方法的一套评测设置。数据污染、版本变化和不一致的算力预算会影响公平性。',['Benchmark','基准评测'],'所有选手按同一套题和规则比赛。',['基线模型','数据泄漏']),
  '数据增强': tlTerm('机器学习 · 实验方法','通过标签保持的变换或合成方式增加训练样本多样性，帮助模型适应输入变化；变换是否合理取决于任务。',['Data Augmentation'],'对练习材料做合理变化，练习模型面对不同表达。',['过拟合','训练集']),
  '样本': tlTerm('统计 · 基本概念','从目标人群或过程获得、实际参与分析的观测单位。样本如何选取会影响结论能推广到谁。',['Sample'],'从大群体中实际观察到的一部分对象。',['总体','抽样']),
  '总体': tlTerm('统计 · 基本概念','研究问题希望描述或推断的全部目标对象、观测或过程，实际研究通常只能抽取其中一部分样本。',['Population'],'真正想了解的整群人或事件。',['样本','抽样']),
  '抽样': tlTerm('统计 · 基本概念','从目标总体选择一部分单位进行观察的方法。随机、分层和便利抽样会带来不同的代表性与偏差。',['Sampling','取样'],'从一大桶里按规则舀出一勺来检查。',['样本','选择偏差']),
  '随机抽样': tlTerm('统计 · 基本概念','按已知的随机机制从抽样框中选择样本，使抽中机会可描述。它有助于减少某些选择偏差，但不自动保证样本足够大或完全代表总体。',['Random Sampling'],'用抽签而不是挑人来选样本。',['抽样','选择偏差']),
  '均值': tlTerm('统计 · 描述统计','观测值之和除以观测数的算术平均，对极端值较敏感。',['Mean','Average'],'把总量平均分给每个观测对象。',['中位数','标准差']),
  '中位数': tlTerm('统计 · 描述统计','将观测值排序后位于中间的位置；偶数个观测时常取中间两个值的平均。它比均值更不容易被极端值拉动。',['Median'],'排好队后站在正中间的数。',['均值','四分位距']),
  '标准差': tlTerm('统计 · 描述统计','描述观测值围绕均值离散程度的量，单位与原变量相同。具体公式依样本或总体定义略有不同。',['Standard Deviation','SD'],'看数据通常离平均值有多远。',['方差','均值']),
  '方差': tlTerm('统计 · 描述统计','各观测与均值偏差平方的平均或无偏估计，用于描述离散程度，单位是原单位的平方。',['Variance'],'先把偏差平方，再求平均来衡量分散。',['标准差','均值'])
});
Object.assign(window.TL_DICT, {
  '人工智能': tlTerm('AI 基础','让计算机完成通常需要人类智能参与的任务的研究与技术领域，机器学习是其中一类方法。',['Artificial Intelligence','AI'],'一组用计算机解决感知、预测或决策问题的方法。',['机器学习','深度学习']),
  '机器学习': tlTerm('AI 基础','从数据中学习可用于预测或决策的规律的方法。效果取决于数据、目标定义、评估方法和应用环境。',['Machine Learning','ML'],'根据一批例子归纳规律，再处理新例子。',['深度学习','训练集','测试集']),
  '监督学习': tlTerm('机器学习','使用带有目标答案的样本训练模型，常用于分类和回归。',['Supervised Learning'],'用带标准答案的练习题教模型。',['分类','回归','训练集']),
  '无监督学习': tlTerm('机器学习','在没有预先提供目标标签的情况下，从数据中寻找结构或表示，例如聚类和降维。',['Unsupervised Learning'],'给模型一堆没有分类标签的材料，让它自己归纳结构。',['聚类','降维','样本']),
  '自监督学习': tlTerm('机器学习','从原始数据构造预测目标来训练表示的方法，不必为每个训练样本人工标注标签。',['Self-supervised Learning'],'把句子里的词遮住，让模型根据其他部分做填空练习。',['预训练','大语言模型']),
  '分类': tlTerm('机器学习 · 任务','预测观测属于预先定义类别中的哪一类。二分类与多分类问题的评估指标有所不同。',['Classification'],'把来信分到“账单、咨询、投诉”等文件夹。',['回归','准确率','混淆矩阵']),
  '回归': tlTerm('机器学习 · 任务','预测连续数值的任务，例如预测温度或房价。',['Regression'],'估计明天的气温是多少度，而不是属于哪种天气类别。',['分类','线性回归']),
  '聚类': tlTerm('机器学习 · 任务','根据样本之间的相似性把数据分成若干组；分组结果依赖特征与算法设置，不一定代表真实类别。',['Clustering'],'按相似主题把一叠未分类的文章分成几堆。',['无监督学习','距离度量']),
  '决策树': tlTerm('机器学习 · 算法','通过一系列特征判断问题逐步划分样本的模型，可用于分类或回归。',['Decision Tree'],'像按“是否下雨、气温高不高”逐步分支的问答流程。',['随机森林','过拟合']),
  '随机梯度下降': tlTerm('深度学习 · 优化','每次使用一个样本或一个小批次估计梯度并更新参数的优化方法；实际深度学习常使用小批量版本。',['Stochastic Gradient Descent','SGD'],'每次看一小批练习题，就调整一次解题方法。',['梯度下降','学习率','批次']),
  '学习率': tlTerm('深度学习 · 训练','控制优化器每次参数更新幅度的超参数。过大可能导致训练不稳定，过小则可能使训练较慢。',['Learning Rate','LR'],'每次下坡迈多大一步。',['梯度下降','超参数','优化器']),
  '超参数': tlTerm('机器学习 · 训练','在模型训练前或训练过程中由研究者设置的控制选项，例如学习率和树深度；它与模型从数据学到的参数不同。',['Hyperparameter','Hyperparameters'],'模型自己学到的是答案；人为选定的学习规则是解题策略。',['学习率','验证集']),
  '模型参数': tlTerm('机器学习 · 训练','模型从训练数据中估计得到的数值，例如神经网络权重。其含义取决于具体模型。',['Model Parameter','Parameter'],'练习后模型内部形成的一组可调数值。',['超参数','训练集']),
  '特征': tlTerm('机器学习 · 数据','用于描述一个观测对象、供模型输入的变量或表示。特征质量和来源会影响模型表现及偏差。',['Feature','输入变量'],'描述一封邮件是否含有链接、发件人是谁等信息。',['标签','数据泄漏']),
  '标签': tlTerm('机器学习 · 数据','监督学习中作为目标答案提供的类别或数值。标签定义错误会影响模型训练和评估。',['Label','Target'],'告诉模型每封邮件的正确类别。',['特征','监督学习']),
  '优化器': tlTerm('深度学习 · 训练','依据损失函数梯度更新模型参数的算法或组件，例如 SGD 与 Adam。',['Optimizer'],'根据错误方向和规则决定参数如何修改。',['梯度下降','学习率']),
  '损失函数': tlTerm('机器学习 · 训练','把模型预测与训练目标之间的差异转成优化目标的函数。损失降低不一定意味着实际应用效果提升。',['Loss Function','Objective Function'],'将预测与答案的差距换算成一个训练分数。',['梯度下降','交叉熵']),
  '批次大小': tlTerm('深度学习 · 训练','一次参数更新所使用的训练样本数量，会影响显存需求、梯度噪声和训练效率。',['Batch Size','Mini-batch Size'],'每次拿几道题一起练习。',['训练集','随机梯度下降']),
  '训练轮次': tlTerm('深度学习 · 训练','模型完整遍历一次训练集称为一轮；训练轮数增加并不自动保证模型更好。',['Epoch','Epochs'],'把同一套练习题从头到尾做一遍。',['过拟合','验证集']),
  'Dropout': tlTerm('深度学习 · 正则化','训练时随机屏蔽一部分网络激活的正则化方法之一，降低神经元对固定协同模式的依赖。',['随机失活'],'练习时随机暂时屏蔽部分提示，减少模型只依赖固定线索。',['正则化','过拟合']),
  '批归一化': tlTerm('深度学习 · 网络层','在小批数据上规范化中间激活并使用可学习参数调整的网络层。训练与推理阶段的统计处理可能不同。',['Batch Normalization','BatchNorm','BN'],'把中间信号调整到较稳定的范围，便于后续层处理。',['深度学习','训练集']),
  '残差连接': tlTerm('深度学习 · 网络结构','将较早的表示通过捷径加到后续层输出的结构，有助于训练较深网络。',['Residual Connection','Skip Connection'],'给新内容保留一条直达通路，避免信息必须层层绕行。',['残差网络','反向传播']),
  '卷积': tlTerm('深度学习 · 网络层','在局部区域共享一组权重来提取模式的运算，常用于图像和其他网格数据。',['Convolution'],'拿一个小滤镜在图像上逐处查看局部模式。',['卷积神经网络','图像分类']),
  '激活函数': tlTerm('深度学习 · 网络层','对神经网络中间信号进行非线性变换的函数；没有非线性时，多层线性运算仍可合并成一个线性变换。',['Activation Function'],'给连续信号加上可弯曲的转换规则。',['深度学习','反向传播']),
  '自然语言处理': tlTerm('人工智能 · 语言','研究计算机处理与生成人类语言的领域，涵盖检索、分类、翻译和文本生成等任务。',['Natural Language Processing','NLP'],'让计算机分析、检索或生成文字。',['大语言模型','文本嵌入']),
  '计算机视觉': tlTerm('人工智能 · 视觉','研究计算机从图像或视频中提取信息的领域，包含分类、检测和分割等任务。',['Computer Vision'],'让计算机从图片中识别对象或位置。',['卷积神经网络','图像分类']),
  '零样本学习': tlTerm('机器学习 · 评估','模型在没有针对当前目标类别提供示例的情况下执行任务的设定；是否成功仍需按具体数据验证。',['Zero-shot Learning','Zero-shot'],'不给示例，直接让模型按文字说明完成任务。',['少样本学习','大语言模型']),
  '少样本学习': tlTerm('机器学习 · 评估','模型只用少量任务示例进行预测或适配的设定。结果对示例选择与提示方式可能敏感。',['Few-shot Learning'],'先看少数几道样题，再解新的题目。',['零样本学习','提示词']),
  '提示词': tlTerm('大模型 · 使用','提供给生成模型的输入指令、问题和上下文。提示写得清楚可以帮助限定任务，但不能保证输出正确。',['Prompt','Instruction'],'给写作助手的任务说明和材料。',['提示工程','大语言模型']),
  '上下文窗口': tlTerm('大模型 · 使用','模型一次处理时可接收的 token 数量上限。超出范围的文本需要选择、压缩或分段处理。',['Context Window','Context Length'],'模型一轮能同时摊开的材料页数有限。',['分词器','大语言模型']),
  '模型推理': tlTerm('机器学习 · 使用','训练完成后，使用模型对新输入计算预测或生成输出的过程。',['Inference','Model Inference'],'训练结束后，用模型处理一份新材料。',['训练集','大语言模型']),
  '知识蒸馏': tlTerm('机器学习 · 压缩','利用较大或较强模型的输出等信息训练较小模型的技术路线。学生模型的效果需要单独评估。',['Knowledge Distillation'],'让经验丰富的老师用示范帮助较小的学生模型学习。',['大语言模型','模型推理']),
  '主成分分析': tlTerm('统计 · 降维','将相关变量线性变换为一组互不相关的主成分，按数据方差排序，用于描述或降维。',['Principal Component Analysis','PCA'],'把许多相关测量压缩成少数综合方向。',['降维','方差']),
  '概率分布': tlTerm('统计 · 概率','描述随机变量可能取值及其概率或概率密度的数学对象。不同分布适用于不同数据生成假设。',['Probability Distribution','Distribution'],'列出抽奖结果及每种结果可能出现的规律。',['随机变量','均值']),
  '正态分布': tlTerm('统计 · 概率','一种以均值和标准差描述的连续概率分布，曲线对称呈钟形。真实数据未必服从正态分布。',['Normal Distribution','Gaussian Distribution'],'常见的钟形概率曲线，不代表所有数据都长这样。',['概率分布','标准差']),
  '标准误': tlTerm('统计 · 推断','统计量在重复抽样中的标准差，用来描述估计的不确定性；它与个体观测值的标准差不同。',['Standard Error','SE'],'如果重复抽很多次，估计值通常会波动多少。',['标准差','置信区间']),
  '置信区间': tlTerm('统计 · 推断','按某种抽样与计算程序构造的区间。频率学派的 95% 置信度指长期重复使用该程序时约 95% 的区间覆盖固定真值。',['Confidence Interval','CI'],'反复按同一规则抽样时，大约 95% 的相应区间会覆盖固定真值。',['标准误','效应量']),
  '假设检验': tlTerm('统计 · 推断','在设定统计假设和模型后，根据数据评估与假设不相容程度的一套方法，不直接给出假设为真的概率。',['Hypothesis Testing'],'先规定一种可检验的说法，再看数据与它是否相容。',['零假设','p 值']),
  '零假设': tlTerm('统计 · 推断','假设检验中作为比较基准的默认统计假设，常表示无差异、无关联或某个指定参数值。',['Null Hypothesis','H0'],'先把“没有差异”当作比较起点，再评估数据是否与它相容。',['假设检验','p 值']),
  'p 值': tlTerm('统计 · 推断','在零假设和统计模型成立时，获得当前或更极端数据的概率。它不是零假设为真的概率，也不衡量效应大小。',['p-value','P value'],'假设零假设成立，观察到这么极端数据有多意外。',['零假设','统计显著性']),
  '统计显著性': tlTerm('统计 · 推断','依据预先设定的显著性水平，对数据是否足以拒绝零假设作出的统计判断；不代表效应大或实际重要。',['Statistical Significance'],'达到规定的统计门槛，不等于结果重要或可复现。',['p 值','效应量']),
  '效应量': tlTerm('统计 · 推断','描述差异或关联大小的指标。选择哪种效应量应与研究问题、量纲和分析设计相匹配。',['Effect Size'],'不仅问有没有差别，还看差别大约有多大。',['置信区间','p 值']),
  '统计功效': tlTerm('统计 · 推断','在特定效应、设计、显著性水平与分析假设下，检出该效应的概率。样本量只是影响功效的因素之一。',['Statistical Power','Power'],'如果某种差异真实存在，研究设计发现它的机会有多大。',['样本量','假设检验']),
  '第一类错误': tlTerm('统计 · 推断','零假设为真时却拒绝零假设的错误，也称假阳性；长期错误率受检验设定影响。',['Type I Error','False Positive'],'把本来没有的差异误报成有差异。',['第二类错误','p 值']),
  '第二类错误': tlTerm('统计 · 推断','零假设为假时没有拒绝它的错误，也称假阴性。检出概率与统计功效相关。',['Type II Error','False Negative'],'差异确实存在，却没能检验出来。',['第一类错误','统计功效']),
  '样本量': tlTerm('统计 · 研究设计','研究纳入或分析的观测单位数。所需数量需结合设计、预期效应、变异和可行性规划。',['Sample Size'],'参加研究或进入分析的观测对象有多少。',['统计功效','抽样']),
  '随机变量': tlTerm('统计 · 概率','取值由随机过程决定的变量；其可能值及概率由概率分布描述。',['Random Variable'],'每次实验结果可能不同的数值记录。',['概率分布','期望值']),
  '四分位距': tlTerm('统计 · 描述统计','第三四分位数与第一四分位数之差，描述中间一半数据的跨度，对极端值相对不敏感。',['Interquartile Range','IQR'],'排序后中间一半数据覆盖的范围。',['中位数','标准差']),
  '相关性': tlTerm('统计 · 关联','描述两个变量共同变化的统计关系。相关性本身不足以证明一个变量导致另一个变量变化。',['Correlation','Association'],'两件事常一起变化，不说明是谁造成谁。',['因果关系','混杂因素']),
  '因果关系': tlTerm('统计 · 研究设计','一个因素的改变会对另一个结果产生影响的关系；确认因果通常需要明确设计、假设及偏差控制。',['Causal Effect','Causality'],'把某个因素改变后，结果因此发生的变化。',['相关性','随机分配']),
  '混杂因素': tlTerm('统计 · 偏差','与暴露或处理以及结果都有关、可能造成观察关联偏离因果效应的因素。是否构成混杂依赖研究问题和因果结构。',['Confounder','Confounding Variable'],'第三个因素同时影响“做了什么”和“结果如何”。',['选择偏差','因果关系']),
  '线性回归': tlTerm('统计 · 模型','用线性组合描述结果变量与一个或多个预测变量关系的模型；模型假设与残差诊断需结合数据检查。',['Linear Regression'],'用一条直线或一个平面概括变量之间的关系。',['回归','混杂因素']),
  '逻辑回归': tlTerm('统计 · 模型','常用于二分类结果的回归模型，通过链接函数描述预测变量与结果概率之间的关系。',['Logistic Regression'],'根据输入估计一个结果属于某类的概率。',['分类','优势比']),
  't 检验': tlTerm('统计 · 推断','基于 t 分布的一类参数检验，常用于均值相关的问题；独立、配对或单样本设计各有对应形式。',['t-test','Student t-test'],'比较均值差异时使用的一类检验方法。',['假设检验','方差分析']),
  '方差分析': tlTerm('统计 · 推断','通过比较组间和组内变异来检验均值差异的一类模型；结果显著后仍需恰当的后续比较。',['Analysis of Variance','ANOVA'],'比较多个组的均值时，分析组间差异相对组内波动有多大。',['t 检验','多重比较']),
  '卡方检验': tlTerm('统计 · 推断','将分类数据的观测频数与指定假设下的期望频数比较的一类检验；小样本时需检查近似条件。',['Chi-square Test','Chi-squared Test'],'比较各类别实际人数与假设下人数差多少。',['分类变量','假设检验']),
  'Bootstrap': tlTerm('统计 · 推断','从观察到的样本中有放回地重复抽样，用于近似估计统计量抽样分布或不确定性的方法。',['自助法','Bootstrap Resampling'],'从现有材料中反复抽取新样本，观察结果会怎么变化。',['置信区间','抽样']),
  '缺失数据': tlTerm('统计 · 数据质量','研究中未观测到的值。缺失机制和处理方式可能影响估计，需要说明处理策略并做适当检查。',['Missing Data','Missingness'],'本该记录的观测没有值，原因可能不同。',['选择偏差','样本']),
  '多重比较': tlTerm('统计 · 推断','同时开展多个统计检验时，偶然出现至少一个假阳性的整体风险可能上升。控制方式应与研究目标相符。',['Multiple Comparisons','Multiple Testing'],'看很多次结果，总有一次偶然显得特别突出。',['第一类错误','假设检验']),
  '观察性研究': tlTerm('研究方法','研究者观察暴露与结果而不分配处理的研究。混杂、选择和测量偏差会限制因果解释。',['Observational Study'],'记录现实中发生的情况，不由研究者安排谁接受什么处理。',['实验研究','混杂因素']),
  '实验研究': tlTerm('研究方法','研究者主动分配处理并观察结果的研究设计；是否能支持因果推断仍取决于分配、执行和分析。',['Experimental Study'],'研究者安排不同处理，再比较后续结果。',['随机对照试验','对照组']),
  '随机对照试验': tlTerm('研究方法','将参与者按随机机制分配到干预组和对照组的实验设计。随机分配有助于平衡混杂因素，但仍需要遵守研究方案并处理失访。',['Randomized Controlled Trial','RCT'],'用随机分组比较一种处理与合适对照的结果。',['随机分配','对照组','盲法']),
  '随机分配': tlTerm('研究方法','用随机机制决定研究对象接受哪种处理的过程。它与从总体中随机抽样是不同的步骤。',['Random Assignment','Randomization'],'用抽签决定谁进入哪个处理组。',['随机抽样','对照组']),
  '对照组': tlTerm('研究方法','按研究设计接受参照条件的组，用于与干预或实验组进行比较。参照条件应与研究问题相符。',['Control Group','Comparison Group'],'保留一组作为对照，判断其他处理带来了什么变化。',['实验研究','随机对照试验']),
  '盲法': tlTerm('研究方法','让参与者、研究人员或评估者中的部分人员不知道分组信息的措施，用于减少某些行为或评估偏差。',['Blinding','Masking'],'评估结果的人不知道对象接受了哪种处理。',['随机对照试验','测量偏差']),
  '预注册': tlTerm('研究方法 · 透明研究','在观察研究结果前记录研究问题、假设或分析计划的做法，可帮助区分事前计划与事后探索。',['Preregistration','Pre-registration'],'先写下计划，再看结果，方便读者辨认哪些分析是事先设定的。',['可重复性','假设检验']),
  '可重复性': tlTerm('研究方法 · 透明研究','不同研究者依据足够透明的材料、代码和流程复现相同分析结果的程度；不同学科用词可能略有差别。',['Reproducibility','Computational Reproducibility'],'别人拿到材料和步骤后，能否算出相同结果。',['可复现性','开源代码']),
  '可复现性': tlTerm('研究方法 · 透明研究','研究发现能否在新的数据、样本或条件下再次观察到；不能把它与用同一数据重跑分析混为一谈。',['Replicability','Replication'],'换一批材料重新研究，能否得到相近发现。',['可重复性','预注册']),
  '系统综述': tlTerm('研究方法 · 文献综合','按预先说明的问题与方法系统检索、筛选并总结相关研究的综述形式。检索范围和纳入规则会影响结论。',['Systematic Review'],'按明确检索和筛选规则，把相关研究找全并总结。',['元分析','发表偏倚']),
  '元分析': tlTerm('研究方法 · 文献综合','用统计方法合并多个研究的效应估计。研究异质性、偏倚和纳入范围都会影响合并结论。',['Meta-analysis','Meta Analysis'],'把多项研究的结果按规则合并估计，同时检查它们是否可比。',['系统综述','异质性']),
  '异质性': tlTerm('统计 · 文献综合','研究或观测之间效应差异超过抽样误差的程度。元分析应报告所用异质性方法并谨慎解释。',['Heterogeneity'],'不同研究观察到的效应大小并不一致。',['元分析','随机效应模型']),
  '发表偏倚': tlTerm('研究方法 · 文献综合','研究发表或被发现的概率与结果方向、显著性等因素相关造成的偏差。系统综述中难以仅凭单一检验排除它。',['Publication Bias','Reporting Bias'],'有趣或显著的结果更容易发表，导致读者看到的研究不完整。',['系统综述','元分析']),
  '纵向研究': tlTerm('研究方法','在多个时间点重复观察同一对象或总体特征的研究设计，有助于描述随时间的变化。',['Longitudinal Study'],'隔一段时间重复观察同一群对象。',['横断面研究','队列研究']),
  '横断面研究': tlTerm('研究方法','在一个时间点或较短时间窗口测量人群特征的研究设计，通常不能单独确定时间先后或因果方向。',['Cross-sectional Study'],'像拍一张快照，同时记录当时的情况。',['纵向研究','观察性研究']),
  '队列研究': tlTerm('研究方法','按某些特征或暴露状态组织研究对象，并随时间观察结果的研究设计，可以是前瞻性或回顾性。',['Cohort Study'],'先按共同特征分组，再观察一段时间后的结果。',['纵向研究','观察性研究']),
  '病例对照研究': tlTerm('研究方法','按是否出现某种结果选择病例与对照，再比较既往暴露信息的研究设计。对照选择和回忆偏差可能影响结果。',['Case-Control Study'],'先分别找到有结果和没有结果的人，再回看他们过去的暴露。',['队列研究','观察性研究']),
  '同行评审': tlTerm('研究方法 · 学术出版','期刊或会议邀请相关领域评审者评价稿件质量与适配度的流程。经过评审不意味着研究无误或结论已被证实。',['Peer Review','Peer Assessment'],'其他研究者检查稿件并提出修改建议。',['预印本','可重复性'])
});

/* ---------- 示例范文与专题论文 ---------- */
window.TL_DEMO = {
  title: '教学示例 · 从研究问题到可靠结论',
  text: `机器学习研究通常从明确的研究问题开始：我们希望模型在什么样的数据上完成什么任务，成功的标准是什么。以医学影像分割为例，研究者常用 U-Net 这样的卷积神经网络，配合 Dice 系数或交并比来评价预测掩膜与标注之间的重叠程度。

训练时最常见的陷阱是过拟合：模型在训练集上表现很好，但泛化到未见过的数据时明显下降。交叉验证和正则化是两种常用的缓解手段；如果类别很不均衡，还可以改用 Focal 损失函数，让模型更多关注难分样本。

近年来，Transformer 结构被引入视觉任务，ViT 将图像切成 patch 后送入自注意力机制，Swin Transformer 进一步用滑动窗口降低计算量。值得注意的是，预训练模型加微调已成为主流范式：先在大规模数据上做自监督学习，再迁移到下游任务。

评估结论时要小心 p 值与置信区间的关系：95% 置信区间表示用同样方法重复抽样，约 95% 的区间会覆盖真实参数。单看 p<0.05 并不等价于效应很大或结论可重复。研究者还需要区分相关性与因果性：混杂因素可能让两者同时变化。倾向得分匹配和双重差分是观察性研究中控制混杂的常用方法。

总之，从提出问题、选择模型与评价指标，到控制偏差、规范报告，每一步都影响结论的可靠性。阅读论文时，先用本地词库理解术语，再用 AI 深度解析核对它在原文语境下的具体含义。`
};

window.TL_PAPERS = [
  {
    "id": "unet",
    "title": "U-Net: Convolutional Networks for Biomedical Image Segmentation",
    "short": "U-Net",
    "year": "2015",
    "tags": "分割网络",
    "authors": "Olaf Ronneberger, Philipp Fischer, Thomas Brox",
    "url": "https://arxiv.org/abs/1505.04597",
    "pdf": "https://arxiv.org/pdf/1505.04597",
    "question": "标注图像较少时，怎样兼顾整体语境与像素定位？",
    "terms": [
      "U-Net",
      "编码器",
      "解码器",
      "跳跃连接",
      "数据增强",
      "生物医学图像分割"
    ],
    "abstract": "【导读】U-Net: Convolutional Networks for Biomedical Image Segmentation（2015）\n作者：Olaf Ronneberger, Philipp Fischer, Thomas Brox\n方向：分割网络　原文：https://arxiv.org/abs/1505.04597\n\n📌 研究问题\n标注图像较少时，怎样兼顾整体语境与像素定位？\n\n🔧 方法要点\n收缩路径提取语境，扩张路径恢复分辨率；跳跃连接把高分辨率特征送到解码端，配合数据增强训练。\n\n✅ 阅读核查\n先看网络结构图，再核对裁剪、增强、损失与数据划分。别把原始小样本实验理解成任何数据都不需标注。\n\n🧭 本文高频术语（点词查看解释）：\nU-Net、编码器、解码器、跳跃连接、数据增强、生物医学图像分割\n\n🔜 建议接着读：TransUNet、Swin-Unet"
  },
  {
    "id": "dice",
    "title": "Generalised Dice overlap as a deep learning loss function for highly unbalanced segmentations",
    "short": "Generalised Dice",
    "year": "2017",
    "tags": "分割损失",
    "authors": "Carole H Sudre, Wenqi Li, Tom Vercauteren, Sébastien Ourselin, M. Jorge Cardoso",
    "url": "https://arxiv.org/abs/1707.03237",
    "pdf": "https://arxiv.org/pdf/1707.03237",
    "question": "小病灶占像素很少，怎样避免大区域支配训练？",
    "terms": [
      "广义Dice损失",
      "Dice系数",
      "类别不平衡",
      "加权交叉熵",
      "体素",
      "学习率"
    ],
    "abstract": "【导读】Generalised Dice overlap as a deep learning loss function for highly unbalanced segmentations（2017）\n作者：Carole H Sudre, Wenqi Li, Tom Vercauteren, Sébastien Ourselin, M. Jorge Cardoso\n方向：分割损失　原文：https://arxiv.org/abs/1707.03237\n\n📌 研究问题\n小病灶占像素很少，怎样避免大区域支配训练？\n\n🔧 方法要点\n把广义 Dice 重叠度用于优化，并用类别体积相关权重重新平衡贡献；论文比较损失在不同不平衡程度和学习率下的表现。\n\n✅ 阅读核查\n分清评估用 Dice 与训练用 Dice 损失。检查权重公式、空类别处理、按批次还是逐图统计。\n\n🧭 本文高频术语（点词查看解释）：\n广义Dice损失、Dice系数、类别不平衡、加权交叉熵、体素、学习率\n\n🔜 建议接着读：Boundary Loss、Focal Loss"
  },
  {
    "id": "focal",
    "title": "Focal Loss for Dense Object Detection",
    "short": "Focal Loss",
    "year": "2017",
    "tags": "检测与损失",
    "authors": "Tsung-Yi Lin, Priya Goyal, Ross Girshick, Kaiming He, Piotr Dollár",
    "url": "https://arxiv.org/abs/1708.02002",
    "pdf": "https://arxiv.org/pdf/1708.02002",
    "question": "大量容易分类的背景样本，为什么会淹没少量困难目标？",
    "terms": [
      "Focal Loss",
      "交叉熵",
      "难例挖掘",
      "RetinaNet",
      "密集目标检测",
      "类别不平衡"
    ],
    "abstract": "【导读】Focal Loss for Dense Object Detection（2017）\n作者：Tsung-Yi Lin, Priya Goyal, Ross Girshick, Kaiming He, Piotr Dollár\n方向：检测与损失　原文：https://arxiv.org/abs/1708.02002\n\n📌 研究问题\n大量容易分类的背景样本，为什么会淹没少量困难目标？\n\n🔧 方法要点\n在交叉熵上加入随预测置信度变化的调制项，降低易样本贡献，并用 RetinaNet 检验该设计。\n\n✅ 阅读核查\n区分调制参数 γ 与类别权重 α；原始任务是目标检测，迁移到医学分割需重新验证。\n\n🧭 本文高频术语（点词查看解释）：\nFocal Loss、交叉熵、难例挖掘、RetinaNet、密集目标检测、类别不平衡\n\n🔜 建议接着读：Generalised Dice、Boundary Loss"
  },
  {
    "id": "boundary",
    "title": "Boundary loss for highly unbalanced segmentation",
    "short": "Boundary Loss",
    "year": "2019",
    "tags": "分割损失",
    "authors": "Hoel Kervadec, Jihene Bouchtiba, Christian Desrosiers, Eric Granger, Jose Dolz, Ismail Ben Ayed",
    "url": "https://proceedings.mlr.press/v102/kervadec19a.html",
    "pdf": "https://proceedings.mlr.press/v102/kervadec19a/kervadec19a.pdf",
    "question": "只看区域重叠，会漏掉哪些轮廓误差？",
    "terms": [
      "边界损失",
      "有符号距离图",
      "区域损失",
      "广义Dice损失",
      "Hausdorff距离",
      "轮廓积分"
    ],
    "abstract": "【导读】Boundary loss for highly unbalanced segmentation（2019）\n作者：Hoel Kervadec, Jihene Bouchtiba, Christian Desrosiers, Eric Granger, Jose Dolz, Ismail Ben Ayed\n方向：分割损失　原文：https://proceedings.mlr.press/v102/kervadec19a.html\n\n📌 研究问题\n只看区域重叠，会漏掉哪些轮廓误差？\n\n🔧 方法要点\n从轮廓距离出发，把边界信息改写为可结合网络概率输出的区域积分；和区域损失联合使用以补充形状信息。\n\n✅ 阅读核查\n核对有符号距离图的正负号、体素间距与组合权重。边界损失可以为负，不能直接当作重叠率。\n\n🧭 本文高频术语（点词查看解释）：\n边界损失、有符号距离图、区域损失、广义Dice损失、Hausdorff距离、轮廓积分\n\n🔜 建议接着读：Generalised Dice、EAGLE"
  },
  {
    "id": "transunet",
    "title": "TransUNet: Transformers Make Strong Encoders for Medical Image Segmentation",
    "short": "TransUNet",
    "year": "2021",
    "tags": "分割网络",
    "authors": "Jieneng Chen, Yongyi Lu, Qihang Yu, Xiangde Luo, Ehsan Adeli, Yan Wang, Le Lu, Alan L. Yuille, Yuyin Zhou",
    "url": "https://arxiv.org/abs/2102.04306",
    "pdf": "https://arxiv.org/pdf/2102.04306",
    "question": "局部卷积如何结合全局关系，同时保留细节？",
    "terms": [
      "TransUNet",
      "Transformer",
      "图像块",
      "长程依赖",
      "跳跃连接",
      "多器官分割"
    ],
    "abstract": "【导读】TransUNet: Transformers Make Strong Encoders for Medical Image Segmentation（2021）\n作者：Jieneng Chen, Yongyi Lu, Qihang Yu, Xiangde Luo, Ehsan Adeli, Yan Wang, Le Lu, Alan L. Yuille, Yuyin Zhou\n方向：分割网络　原文：https://arxiv.org/abs/2102.04306\n\n📌 研究问题\n局部卷积如何结合全局关系，同时保留细节？\n\n🔧 方法要点\n将卷积特征图切成 token 送进 Transformer 编码，再由解码器与高分辨率特征融合，恢复分割输出。\n\n✅ 阅读核查\n对照 CNN、Transformer 与混合编码器的消融；注意预训练和输入分辨率是否一致。\n\n🧭 本文高频术语（点词查看解释）：\nTransUNet、Transformer、图像块、长程依赖、跳跃连接、多器官分割\n\n🔜 建议接着读：U-Net、Swin-Unet"
  },
  {
    "id": "swinunet",
    "title": "Swin-Unet: Unet-like Pure Transformer for Medical Image Segmentation",
    "short": "Swin-Unet",
    "year": "2021",
    "tags": "分割网络",
    "authors": "Hu Cao, Yueyue Wang, Joy Chen, Dongsheng Jiang, Xiaopeng Zhang, Qi Tian, Manning Wang",
    "url": "https://arxiv.org/abs/2105.05537",
    "pdf": "https://arxiv.org/pdf/2105.05537",
    "question": "能否用分层 Transformer 完成 U 形编码与解码？",
    "terms": [
      "Swin-Unet",
      "Swin Transformer",
      "移位窗口",
      "块合并",
      "块扩展",
      "编码器"
    ],
    "abstract": "【导读】Swin-Unet: Unet-like Pure Transformer for Medical Image Segmentation（2021）\n作者：Hu Cao, Yueyue Wang, Joy Chen, Dongsheng Jiang, Xiaopeng Zhang, Qi Tian, Manning Wang\n方向：分割网络　原文：https://arxiv.org/abs/2105.05537\n\n📌 研究问题\n能否用分层 Transformer 完成 U 形编码与解码？\n\n🔧 方法要点\n用 Swin Transformer 的移位窗口提取分层特征，以块扩展恢复分辨率，再配合跳跃连接融合不同层信息。\n\n✅ 阅读核查\n比较窗口内注意力与跨窗口交互；检查块合并、块扩展如何改变张量尺寸。此处记录 2021 年预印本。\n\n🧭 本文高频术语（点词查看解释）：\nSwin-Unet、Swin Transformer、移位窗口、块合并、块扩展、编码器\n\n🔜 建议接着读：U-Net、TransUNet"
  },
  {
    "id": "eagle",
    "title": "EAGLE: an edge-aware gradient localization enhanced loss for CT image reconstruction",
    "short": "EAGLE",
    "year": "2025",
    "tags": "CT重建",
    "authors": "Yipeng Sun, Yixing Huang, Zeyu Yang, Linda-Sophie Schneider, Mareike Thies, Mingxuan Gu, Siyuan Mei, Siming Bayer, Frank G. Zöllner, Andreas Maier",
    "url": "https://doi.org/10.1117/1.JMI.12.1.014001",
    "pdf": "",
    "question": "像素误差可能抹掉哪些细节？怎样让 CT 重建目标也关注边缘和梯度变化？",
    "terms": [
      "EAGLE损失",
      "梯度方差",
      "频谱分析",
      "低剂量CT",
      "视野扩展",
      "LPIPS",
      "均方误差",
      "结构相似性"
    ],
    "abstract": "【导读】EAGLE: an edge-aware gradient localization enhanced loss for CT image reconstruction（2025）\n作者：Yipeng Sun, Yixing Huang, Zeyu Yang, Linda-Sophie Schneider, Mareike Thies, Mingxuan Gu, Siyuan Mei, Siming Bayer, Frank G. Zöllner, Andreas Maier\n方向：CT重建　原文：https://doi.org/10.1117/1.JMI.12.1.014001\n\n📌 研究问题\n像素误差可能抹掉哪些细节？怎样让 CT 重建目标也关注边缘和梯度变化？\n\n🔧 方法要点\nEagle-Loss 将梯度图切成局部块，计算块内变化形成方差图，再在频域分析关键特征，旨在改善重建锐度和边缘定义。\n\n✅ 阅读核查\n原文评估低剂量 CT、视野扩展和光子计数 CT 超分辨，并将损失整合到多种网络和 ART 正则项中。分清论文报告的图像质量指标与临床诊断结局。\n\n🧭 本文高频术语（点词查看解释）：\nEAGLE损失、梯度方差、频谱分析、低剂量CT、视野扩展、LPIPS、均方误差、结构相似性\n\n🔜 建议接着读：Boundary Loss、NLOS 人体运动"
  },
  {
    "id": "nlos",
    "title": "Non-Line-of-Sight Estimation of Fast Human Motion with Slow Scanning Imagers",
    "short": "NLOS 人体运动",
    "year": "2024",
    "tags": "非视域成像",
    "authors": "Javier Grau Chopite, Patrick Hähn, Matthias B. Hullin",
    "url": "https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/12133_ECCV_2024_paper.php",
    "pdf": "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/12133.pdf",
    "question": "逐点扫描一帧期间人持续移动，墙面上的间接反射会怎样混合多个姿态？",
    "terms": [
      "非视域成像",
      "飞行时间",
      "瞬态图像",
      "运动偏斜",
      "人体姿态估计",
      "中继墙",
      "光锥变换",
      "扫描频率"
    ],
    "abstract": "【导读】Non-Line-of-Sight Estimation of Fast Human Motion with Slow Scanning Imagers（2024）\n作者：Javier Grau Chopite, Patrick Hähn, Matthias B. Hullin\n方向：非视域成像　原文：https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/12133_ECCV_2024_paper.php\n\n📌 研究问题\n逐点扫描一帧期间人持续移动，墙面上的间接反射会怎样混合多个姿态？\n\n🔧 方法要点\n论文分析动态场景与扫描硬件的时空错位，提出显式整合 motion skew 的动态成像模型，并据此构建人体姿态估计基线。\n\n✅ 阅读核查\n原文指出慢扫描可产生系统性时空偏斜，静态重建会因此不可靠。对照真实慢扫描与仿真设置，读清测量时间、成像模型与姿态误差定义。\n\n🧭 本文高频术语（点词查看解释）：\n非视域成像、飞行时间、瞬态图像、运动偏斜、人体姿态估计、中继墙、光锥变换、扫描频率\n\n🔜 建议接着读：EAGLE"
  },
  {
    "title": "公式渲染演示（功能专题 · 非论文导读）",
    "year": "功能演示",
    "tags": "演示 · 不计入导读",
    "demo": true,
    "abstract": "这不是论文，而是公式自动渲染功能的演示板，不计入六篇导读。正文公式以 LaTeX 源码写入，页面加载时由 KaTeX 自动排版为印刷体；在任何论文里粘贴带 LaTeX 源码的段落，看到的就是同样的效果。\n\n先复习几个老朋友。欧拉公式被公认为最美的数学公式：$$e^{i\\pi}+1=0$$ 它把自然常数、虚数单位、圆周率和 0、1 这五个最重要的常数连在一个等式里。\n\n概率与统计方向，高斯积分是很多推导的起点：$$\\int_{-\\infty}^{+\\infty}e^{-x^2}\\,dx=\\sqrt{\\pi}$$ 贝叶斯定理告诉我们如何根据新证据更新信念：$$P(A\\mid B)=\\frac{P(B\\mid A)\\,P(A)}{P(B)}$$\n\n深度学习方向，Softmax 把任意实数向量归一化为概率分布：$$\\sigma(z_i)=\\frac{e^{z_i}}{\\sum_{j=1}^{K}e^{z_j}}$$ 注意力机制是 Transformer 的核心，缩放点积形式写作：$$\\mathrm{Attention}(Q,K,V)=\\mathrm{Norm}\\left(\\frac{QK^{\\top}}{\\sqrt{d_k}}\\right)V$$ 其中 Norm 就是上式 Softmax 的按行归一化。\n\n初等数学也来报到，一元二次方程的求根公式：$$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$$\n\n以上公式全部实时渲染，无需插件；配合术语标记，读公式时遇到陌生符号，也能点旁边的术语回到词库查含义。"
  }
];
