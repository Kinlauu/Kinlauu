// Explanatory examples use mm, N, s unless the panel specifies other units.
// The source list concerns the method. The comparison values are teaching examples.
const references={
 force:['Engineering Statics · 二力构件与结构分析','https://engineeringstatics.org/Chapter_06-structures.html'],
 beam:['MIT · 梁的应力与截面性质','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/96d839b02e4a6c63cf8031800e89cccd_MIT3_11F99_bstress.pdf#page=6'],
 impulse:['OpenStax · 冲量与平均力','https://openstax.org/books/college-physics-2e/pages/8-2-impulse'],
 buckle:['MIT · 压杆屈曲','https://ocw.mit.edu/courses/16-001-unified-engineering-materials-and-structures-fall-2021/mit16_001_f21_lec33lec34lec35.pdf'],
 belt:['Gates · 轻型与精密带传动手册','https://www.gates.com/content/dam/documents-library/catalogs/light-power-and-precision-manual.pdf'],
 gear:['KHK · 齿轮技术资料','https://khkgears.net/korea/pdf/technical-reference.pdf'],
 planet:['MIT · 行星轮系分析','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/9cb36ff5ff2844014e98d907d020aea8_MIT2_007s09_lec13.pdf#page=28'],
 life:['SKF · 依据额定寿命选型','https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life'],
 bolt:['NASA · 紧固件设计手册','https://ntrs.nasa.gov/api/citations/19900009424/downloads/19900009424.pdf#page=19'],
 seat:['SKF · 轴承座与挡肩精度','https://www.skf.com/rs/products/super-precision-bearings/principles/bearing-selection-process/bearing-interfaces/accuracy-of-seats'],
 cup:['Schmalz · 真空吸盘与作用力','https://www.schmalz.com/en/support/know-how/vacuum-knowledge/the-vacuum-system-and-its-components/vacuum-suction-cups'],
 link:['MechRef · 平面机构与自由度','https://www.mechref.org/md/Planar_mechanisms/'],
 four:['MechRef · 四杆机构应用','https://www.mechref.org/dyn/four_bar_linkages_applications/'],
 work:['OpenStax · 变力做功','https://openstax.org/books/university-physics-volume-1/pages/7-1-work'],
 motor:['RoboMaster · M2006 P36 使用说明，第 3 页','https://cdn-hz.robomaster.com/tem/RM%20M2006%20P36%E7%9B%B4%E6%B5%81%E6%97%A0%E5%88%B7%E5%87%8F%E9%80%9F%E7%94%B5%E6%9C%BA%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E%20%E5%8F%91%E5%B8%83%E7%89%88.pdf#page=3'],
 inertia:['maxon · 减速器与转动惯量','https://support.maxongroup.com/hc/en-us/articles/360006129633-Gearhead-Mass-inertia'],
 step:['Analog Devices · 细分驱动与定位精度','https://www.analog.com/en/resources/analog-dialogue/articles/mastering-precision-understanding-microstepping.html'],
 response:['密歇根大学 CTMS · 系统响应指标','https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=SystemAnalysis'],
 anodize:['美国铝阳极氧化协会 · 工艺与尺寸','https://www.anodizing.org/anodized-aluminum-faq/'],
 carbon:['NASA · 复合材料螺栓连接设计','https://ntrs.nasa.gov/api/citations/19880005638/downloads/19880005638.pdf'],
 cnc:['Protolabs · CNC 复杂特征的加工设计','https://www.protolabs.com/resources/design-tips/mastering-complex-features-on-machined-parts/'],
 print:['Prusa · 面向 3D 打印的建模','https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135'],
 fea:['COMSOL · 结构力学模块指南','https://doc.comsol.com/6.1/doc/com.comsol.help.sme/StructuralMechanicsModuleUsersGuide.pdf'],
 mesh:['COMSOL · 如何识别模型中的奇异性','https://www.comsol.com/blogs/how-identify-resolve-singularities-model-meshing'],
 test:['NIST · 测量过程与重复性','https://www.itl.nist.gov/div898/handbook/toolaids/pff/mpc.pdf'],
 review:['NASA · 工程方案决策分析','https://www.nasa.gov/reference/6-8-decision-analysis/'],
 friction:['Modern Robotics · 接触摩擦','https://modernrobotics.northwestern.edu/nu-gm-book-resource/12-2-1-friction/'],
 jacobian:['Modern Robotics · 开链机构静力学','https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-2-statics-of-open-chains/']
}
const designCases=[
// Heading, what to look at, worked example, engineering check, caption, control, source.
['沿轮端反力找出谁在承载',
'先把轮端简化为一个节点。假设上方斜杆受压，另一根水平杆只提供水平力。地面对轮子的支持力必须由斜杆的竖直分量平衡。斜杆越平，为了分担同样的竖向载荷，它承受的轴力就越大。',
'设轮端竖向反力为 300 N，斜杆与水平夹角为 θ。取竖直方向平衡得到 N sin θ = 300 N。θ 从 60° 降到 30°，轴力从 346 N 增至 600 N。此时水平杆还要平衡约 520 N 的水平分量。',
'把这个轴力带回九号连杆。若 600 N 的作用线偏离板件中面 5 mm，截面还要承受 3 N·m 的附加弯矩。先看销轴是单侧支承还是双侧支承，再决定用拉压杆还是梁来校核。',
'箭头只表示轮端节点受到的力。蓝色为斜杆压力，橙色为地面反力。',['斜杆倾角','°',15,80,30,1],'force'],
['把材料移到离中性轴更远的位置',
'将支撑臂简化成等截面悬臂梁。受弯时，上下表面分别拉伸和压缩，中性轴附近的纵向应变较小。同一块材料转个方向，外层纤维到中性轴的距离就会改变。',
'取长度 200 mm、端载 50 N、弹性模量 70 000 N/mm²。20 × 10 mm 的实心矩形平放时，I = 1 667 mm⁴，端部挠度约 1.14 mm。转 90° 后，I 增至 6 667 mm⁴，挠度降到 0.29 mm，截面面积保持 200 mm²。',
'抗弯刚度增至四倍，最大弯曲应力却只减半，因为最外层距离也翻倍了。给支撑臂加高前，检查横向载荷下的弱轴、关节净空和孔边剩余壁厚。',
'两截面等面积。蓝色虚线为弯曲中性轴，橙色标出最外层。',['截面高度','mm',8,25,20,1],'beam'],
['把落地过程画成力与时间的曲线',
'称重传感器测到的是地面反力。先减去重力，剩下的净力对时间积分，才是竖直动量的变化。比较两次落地时，需要同时看曲线面积、持续时间和最高点。',
'假设 10 kg 的机器人以 2 m/s 触地，20 ms 后停止且不回弹。净冲量为 20 N·s，平均净力为 1 000 N。若净力呈三角脉冲，峰值为 2 000 N，加回重力后地面反力峰值约为 2 098 N。',
'把缓冲时间增加到 40 ms，再检查缓冲件是否提前触底。若发生反弹，速度变化还要计入反弹速度。疲劳复盘要保留每次冲击的幅值与循环次数，不能只保存最大值。',
'两条三角形曲线的面积相等。蓝线是 20 ms 基准，橙线随缓冲时间改变。',['缓冲时间','ms',10,60,40,1],'impulse'],
['推杆先弯，还是先压坏',
'把端部约束换成有效长度 KL，再沿最容易弯曲的方向求截面惯性矩。即使截面积相同，约束转动的方式也会大幅改变临界载荷。',
'取直径 6 mm、长 300 mm 的理想钢圆杆，E = 200 GPa，I = πd⁴/64 ≈ 63.6 mm⁴。两端铰支时 K = 1，临界力约 1 395 N。若改成一端固支一端自由，K = 2，临界力只有约 349 N。',
'再用临界力除以截面积，判断这一应力是否仍在弹性范围。短粗杆、初始弯曲和偏心载荷都会让理想模型失准。设计时应检查导向间隙和伸出最长的姿态。',
'图中侧向弯曲是失稳形状示意，幅值经过放大，不能读作真实位移。',['有效长度 KL','mm',250,600,300,10],'buckle'],
['先确定节线，再给张紧留出行程',
'把同步带想成由一排等间距齿连接的闭环。带轮每转一圈，节线移动 z 个节距，所以应使用节径。带轮的外径随齿形而变，量外径代入会把误差带进中心距。',
'20 齿和 30 齿、节距 2 mm，对应节径 12.73 和 19.10 mm。两段半圆弧合计近似占 50 mm，200 mm 的带还剩 150 mm。先估两轴相距 75 mm，再加上不等径修正，得到 74.93 mm。',
'如果图纸已经把两轴定死，先反算所需带长，再选成品齿数。增加一个带齿，节线长增加 2 mm，中心距约增加 1 mm。把这部分偏差和装带空间一起分配给滑槽，张紧力另按手册核定。',
'两个虚线圆代表节圆。下方试算器可再修改两轮齿数与节距。',['带齿数','齿',75,125,100,1],'belt'],
['看清齿根和齿面各自承担什么',
'在小齿轮上画分度圆，把扭矩换成切向力，再沿啮合线分解出径向力。齿根像短悬臂承受弯曲，接触区还承受局部挤压。两个位置需要分别判断。',
'以模数 1.5 mm、16 齿的小轮为例，分度圆直径 24 mm。输入扭矩 3 N·m，切向力为 6 000/24 = 250 N。假设工作压力角 20°，径向力约 91 N，这一分量还会传到轴承座。',
'正变位能改变齿根几何，但给定扭矩和分度圆时，名义切向力的计算没有因此消失。比较方案时，应把刀具齿形、变位系数、齿顶厚度和实际中心距一起提交给加工方。',
'示意图以分度圆代替真实齿廓，显示力的大小和方向。滑块改变输入扭矩。',['输入扭矩','N·m',1,6,3,.5],'gear'],
['用正反加载把回差和扭转变形拆开',
'先明确参考端。固定差速机构的另一个输出，缓慢从正扭矩扫到负扭矩，同时记录输入端和被测输出端的角度。零扭矩附近的换向空程与有载区的斜率反映不同问题。',
'假设锥齿轮一级输入侧有 0.6° 的空程，转速比为 1.5，折算到输出为 0.4°。再串联一段输出侧等效刚度 100 N·m/rad 的同步带。单向加载 1 N·m 时，弹性扭转约 0.57°。',
'从 +1 N·m 换到 −1 N·m，弹性角变化要计两个方向，估计总摆幅为 0.4° + 2 × 0.57° ≈ 1.55°。可先刚性替代带传动复测，观察哪一段消失。不同差速约束下要重算传动比。',
'横轴为输出角，纵轴为扭矩。中间橙段表示几何空程，两侧斜线表示等效弹性。',['双向载荷幅值','N·m',.5,3,1,.1],'gear'],
['沿着行星架观察相对转速',
'拿一个简单行星级，先在图上标出固定件、输入件和输出件。站在行星架上观察，太阳轮和齿圈之间的相对转速满足齿数关系。固定齿圈后，行星架减速并与太阳轮同向。',
'若太阳轮 12 齿、齿圈 48 齿，标准同模数几何给出行星轮 18 齿。太阳轮每转 5 圈，行星架转 1 圈。以 3 000 r/min 输入、效率假设 90% 计算，输出为 600 r/min，扭矩约增至 4.5 倍。',
'还要检查装配相位。三颗均布行星轮对应 (48 + 12)/3 = 20，为整数。即使能均布，也要检查相邻行星轮净空和小太阳轮根切。用于关节时，按相同输出工况比较候选减速器的回差、刚度和温升。',
'节圆按齿数比例绘制。滑块保持太阳轮和齿圈齿数之和可被 3 整除。',['内齿圈','齿',36,72,48,6],'planet'],
['为什么轴承载荷能大于轮端外力',
'画一根带悬臂的轴，两支点相距 L，轮端载荷 F 位于右支点外 e 处。对左支点取矩，得到右支点反力 RB = F(1 + e/L)。左支点反力方向相反，两者共同平衡外力和倾覆力矩。',
'轮端 300 N，支点跨距 60 mm，外伸 30 mm。右轴承承受 450 N，左轴承反向承受 150 N。若右轴承是只承受径向力的普通球轴承，误把 300 N 代入额定寿命式，寿命估计会放大约 3.38 倍。',
'优先尝试缩短外伸或增大支点跨距，再决定是否加大轴承。成对预紧、轴向载荷和交叉滚子轴承承受力矩时，应使用相应厂商的等效载荷方法。',
'箭头为轴受到的力。改变悬臂长度，观察左支点何时不再需要反向反力。',['轮端外伸 e','mm',0,60,30,5],'life'],
['把螺栓和被夹件看作两根弹簧',
'紧固时，螺栓伸长，被夹件压缩。施加轴向分离力后，一部分外力使螺栓继续伸长，其余部分释放被夹件的压缩。接合面一旦张开，原来的载荷分配关系就失效了。',
'设初始预紧力 4 kN，螺栓分担系数 C = 0.2。施加 3 kN 分离力，螺栓拉力为 4 + 0.2 × 3 = 4.6 kN，剩余夹紧力为 4 − 0.8 × 3 = 1.6 kN。外力增至 5 kN 时，理想模型刚好分离。',
'摩擦状态变化时，同一个拧紧力矩会得到不同预紧力。先用装配试样标定，再确认上限不损伤螺纹、下限仍能夹紧。轴承内部预紧还要另测启动力矩和游隙。',
'两条曲线的纵向差等于分离外力。橙线降到零后，接合面已无法继续分担载荷。',['分离外力','kN',0,7,3,.25],'bolt'],
['把轴向尺寸链和孔轴线误差分开查',
'把两挡肩间距记为 H，装入件厚度分别为 A 和 B。封闭环是剩下的间隙 G = H − A − B。极限尺寸法要把使 G 最小的三项同时组合，不能简单用三个名义值判断能否装入。',
'H = 30.00 ± 0.05 mm，A = 20.00 ± 0.03 mm，B = 9.95 ± 0.04 mm。名义间隙是 0.05 mm，但最坏组合变成 29.95 − 20.03 − 9.99 = −0.07 mm，另一端可达 0.17 mm。',
'若问题是两孔轴线倾斜，即使增大轴向间隙也可能卡滞。可用同一根检验芯轴分别穿单座与双座，并在锁紧前后复测。这样能区分轴向顶死、孔位偏差和装配变形。',
'色带表示全部可能的轴向间隙。零线左侧为干涉，右侧为间隙。',['名义间隙','mm',0,.25,.05,.01],'seat'],
['先算吸得住，再算会不会滑',
'真空吸盘贴在水平物体上方起吊，主要靠法向吸力。贴在竖直侧面时，重力沿接触面作用，防止下滑还依赖摩擦。两种安装方向对同一个吸盘的要求不同。',
'有效直径 30 mm 对应面积 707 mm²。压差 60 kPa 即 0.06 N/mm²，理想法向力约 42.4 N。若界面摩擦系数假设为 0.4，按库仑模型，竖直壁面可提供的切向力上限只有 17.0 N。',
'把真空表接在靠近吸盘的位置，记录吸附、旋转和停泵后的压力。若旋转时压力降得更快，分段隔离气滑环和软管再查漏。示例未计加速度、剥离力矩与安全系数，不能作为额定起吊能力。',
'橙色为压差产生的法向作用，蓝色为抗滑摩擦上限。实际摩擦力随载荷变化。',['工作压差','kPa',10,80,60,5],'cup'],
['同一组杆长，改机架就会改运动形式',
'把四个转动副连成闭环，先选哪一根固定，再标记输入杆。普通平面四杆机构有三根活动杆和四个低副，故自由度为 3 × 3 − 2 × 4 = 1。这个数字只告诉你需要几个独立输入。',
'取四根杆长度依次为 30、70、80、60 mm。30 + 80 小于 60 + 70。固定 30 mm 最短杆时，两侧杆均可整转。固定任一相邻杆，最短杆成为曲柄。固定 80 mm 对边，两侧都只摆动。',
'把机构装进轮腿后，即使几何上允许整转，也可能碰到支架、轮胎或线束。先用闭环解检查整段姿态，再用实体包络做限位，尤其注意铰点共线附近的装配分支。',
'图中杆长保持不变，橙色标出所选机架。滑块切换固定边，不改变闭环自由度。',['固定边编号','',1,4,1,1],'link'],
['同样的推力，为什么快到末端时推不动',
'看输出铰点 D 到连杆作用线的垂直距离。这个力臂等于摇杆长乘以传动角的正弦。作用线经过 D 时，连杆仍可有很大轴力，但它对输出杆没有转动效果。',
'若摇杆长 60 mm，连杆轴力 200 N，传动角 60° 时输出力矩约 10.39 N·m，降到 10° 后只有 2.08 N·m。反过来看，要在 10° 维持 10 N·m，理想轴力已接近 960 N。',
'检查外载反向、销孔间隙和弹性变形后，机构会落在共线位置的哪一侧。需要保持负载的机构应单独设计限位与保持措施，不能把理想瞬时死点当作可靠锁止。',
'水平线为连杆力的作用线，蓝色虚线是有效力臂。图中只取输出杆作自由体。',['传动角 γ','°',0,90,60,1],'four'],
null,
['把弹簧的推力曲线换成关节做功',
'气弹簧在不同压缩位置的推力可能不同。先画伸出过程的力与位移曲线，面积给出可释放的机械功。再把每个姿态的作用线画回腿部，检查转矩方向有没有改变。',
'用线性近似，弹簧在 40 mm 伸出行程内从 500 N 降至 400 N，平均推力 450 N，做功约 18 J。若只把这部分能量全部用于抬高 10 kg 物体，理论高度增量约为 0.18 m。',
'18 J 是示例弹簧输出的功。真实跳跃还涉及电机做功、离地前质心抬升、轮系转动和摩擦。分别测量压入和伸出曲线，二者围成的面积可帮助估计每循环损失。',
'橙色面积是选定行程内的释放功。曲线为假设的线性特性，不能替代实际弹簧曲线。',['伸出行程','mm',5,40,40,5],'work'],
['先在曲线上找工作点，再谈扭矩余量',
'把传动链从轮端往回画。先圈出厂家曲线的测量位置，然后只折算其外部的传动级。一个可靠的自检方法是比较前后机械功率，减速级在稳定正向驱动时不会凭空增加功率。',
'设 P36 输出轴在 100 r/min 下承担 0.5 N·m，输出功率为 0.5 × 2π × 100/60 ≈ 5.24 W。若总机械效率假设为 80%，转子侧约需 6.54 W，转速约 3 600 r/min，转矩约 0.0174 N·m。',
'把目标点标到相同电调和供电条件的曲线上，另列起步峰值和持续时间。这里的效率及负载仅用于演算，实际连续工作能力还要看厂商工作范围和整机温升。',
'蓝色表示转子侧，橙色表示减速输出侧。试算保持输出扭矩 0.5 N·m、机械效率 80%。',['输出转速','r/min',50,300,100,10],'motor'],
['质量相同，放到轮缘更难加速',
'把轮子切成很多小质量块，每一块对转动惯量的贡献都乘以到转轴距离的平方。把一克材料从半径 20 mm 移到 60 mm，它的贡献会变成原来的九倍。',
'取质量 0.4 kg、半径 60 mm 的轮子。均匀实心盘的惯量为 0.00072 kg·m²，薄环为 0.00144 kg·m²。两者角加速度均为 100 rad/s² 时，单是转动加速就需要 0.072 和 0.144 N·m。',
'如果整车还要平动，别漏掉推动车身所需的轮端力。把全部负载折算到电机侧，再加转子、联轴器和齿轮的惯量。提高减速比也会提高达到同一轮速时所需的电机转速。',
'两种轮子的质量固定为 0.4 kg。滑块改变半径，读数只比较绕中心轴的转动惯量。',['轮半径','mm',30,90,60,5],'inertia'],
['指令走了一小格，工作台走了多远',
'步进驱动器细分的是相电流指令。转子需要产生足以克服负载和静摩擦的增量力矩，工作台才会动。即使电机轴已动，丝杠螺母的反向间隙也可能吃掉最初几步。',
'取 8 mm 导程和每转 200 个整步，每整步 40 μm。16 细分时每条指令为 2.5 μm。假设换向存在 20 μm 空程，则反向发出约 8 条指令才刚好消除这段间隙。',
'先从同一方向逼近一个位置，记录多次读数的散布。再换方向逼近，比较两组均值。前者反映重复性，后者可以暴露换向偏差。细分加倍后若差值不变，应检查机械间隙。',
'横轴为换向后累计指令位移，纵轴为理想化工作台位移。橙线模拟 20 μm 空程。',['细分数 2ⁿ','',0,6,4,1],'step'],
['把反转动作拆成三条时间线',
'记录位置指令、转子编码器和末端编码器，把它们对齐到同一时钟。给三条曲线约定同一判据，例如超过各自终值的 10%。比较首次越过阈值的时间，比只报一个控制频率更有解释力。',
'示例中，指令在 0 ms 变化，转子在 4 ms 首次动作，末端在 16 ms 动作。前段差 4 ms，后段差 12 ms。若采样频率为 1 kHz，这两个时间差分别跨越 4 和 12 个采样周期。',
'用相同幅值分别做同向加速与反向加速。如果延迟主要发生在反向，优先排查回差和静摩擦。若两者都慢，再对比电流限制、惯量和滤波。还要另测超调与稳定时间。',
'阶跃边沿仅表示各信号的事件时刻。图中后段延迟是假设值，不能由它单独判断故障原因。',['轴到末端延迟','ms',1,24,12,1],'response'],
['把屈服、弹性变形和表面尺寸分别验算',
'承载时永久变形和使用时弹性变形是两个问题。先用载荷和截面算应力，再用弹性模量算伸长。即使材料允许应力明显提高，若弹性模量只变了一点，使用时的位置误差也只改善一点。',
'假设一根长 200 mm、截面 40 mm² 的拉杆承受 2 000 N。名义应力为 50 MPa。E 从 69 GPa 变为 72 GPa 时，伸长从约 0.145 mm 降至 0.139 mm，差值只有约 6 μm。',
'再看表面处理。若供应商确认孔壁单侧向内增长 5 μm，孔径就会缩小 10 μm。不能把总膜厚直接当作向外增长量。把配合面是否遮蔽及成品尺寸的验收状态写进图纸。',
'虚线为加载前端面，橙色延长量为放大示意。材料模量为比较参数，未指定牌号和状态。',['弹性模量','GPa',65,80,69,1],'anodize'],
['从断口位置判断先查哪一种破坏',
'把销轴力传入碳板的区域分成三块看。孔壁受挤压，垂直于拉力的剩余截面承担拉伸，孔到自由端之间可能形成两条剪出路径。层间起翘则提示还要检查剥离或偏心弯曲。',
'板宽 20 mm、厚 2 mm、孔径 6 mm，销载 600 N。平均承压为 600/(6 × 2) = 50 MPa，净截面平均拉应力为 600/[(20 − 6) × 2] ≈ 21.4 MPa。两者对应不同失效模式，不能直接取大值判定谁先坏。',
'若孔向端部撕开，可先增大孔心至自由边的距离，再与加宽板件做对照。保持铺层、孔加工和夹紧条件一致，记录裂纹起点。判定仍需同铺层同方向的许用数据或试验。',
'橙色为剪出路径，蓝色为净截面。滑块改变孔心到自由端的距离 e，计算采用两条直剪面近似。',['孔心边距 e','mm',6,18,10,1],'carbon'],
['把壳体图纸翻译成刀具能走的路径',
'从开口方向看内腔。圆柱铣刀无法直接加工零半径内角。若深腔角落只给很小的圆角，刀具直径必须更小，悬伸与直径的比值随之增大，可能增加让刀、振动与精加工次数。',
'同样深 24 mm 的腔，内角 R2 对应理论最大刀径 4 mm，深径比至少为 6。若功能允许改为 R4，理论最大刀径可达 8 mm，深径比下限降至 3。实际通常还会留出圆弧插补余量。',
'先确认内角是否真要给方形配件让位。可以把配件倒角、在角部局部避空，或拆件加工。报价时让两版使用相同材料、批量、公差和后处理，再比较机时和装夹次数。',
'俯视内腔的一个角。蓝色圆是几何上可容纳的最大刀具截面，实际刀径还要看刀路与刀柄。',['内角半径 R','mm',1,6,2,.5],'cnc'],
['打印出来的带，卸载后能回到原长吗',
'用同一批材料分别打印沿带长铺丝和跨层受力的试样。保持壁数、填充、温湿度和加载时间一致。量标距而非夹具行程，避免把夹持端滑动算成材料伸长。',
'初始标距 100 mm，加载后立即变成 102 mm，保持后变成 104 mm，卸载并等待规定时间后为 101 mm。总伸长率为 4%，保持过程多伸长 2 个百分点，当前残余伸长率为 1%。',
'若卸载后继续恢复，记录恢复时间，不要过早判断永久变形。柔性带还要测绕轮后的齿距和循环寿命。对刚性机架则更应该比较不同方向的弯曲挠度与层间开裂。',
'四个测点代表装夹前、刚加载、保持结束和卸载后。点间折线只帮助读数，不代表真实蠕变曲线。',['卸载后标距','mm',100,104,101,.1],'print'],
['先用两种支承给仿真结果定一个范围',
'一个孔能否传递弯矩取决于销轴、端面夹紧和接触。先用相同跨度、载荷与材料比较简支梁和两端固支梁。只改变转动约束，就能看到支承假设对位移的影响。',
'跨度 300 mm，中心载荷 100 N，E = 70 000 N/mm²，I = 2 000 mm⁴。细长梁小挠度模型下，简支端中点挠度 FL³/(48EI) ≈ 0.402 mm，两端固支为 FL³/(192EI) ≈ 0.100 mm。',
'两种模型的竖直反力都能各为 50 N，说明反力平衡只是第一步。继续核对端部转角、支座弯矩和实物加载位移。真实结构若有接触间隙或截面突变，不保证落在这两条理想曲线之间。',
'同一载荷下，蓝线为简支，橙线为固支。挠度用同一倍率放大，灰线表示未变形轴线。',['中心载荷','N',40,160,100,10],'fea'],
['用两列结果辨认网格奇异性',
'在重构后的髋关节上固定一个真实测点，再选一条距孔边固定距离的应力路径。每次细化网格都用相同坐标、相同载荷和相同接触设置比较。不要追着每次计算的最红位置移动测点。',
'三档网格的位移依次为 0.420、0.450、0.456 mm。相邻变化从 6.67% 降到 1.32%。若尖角峰值却从 120 升到 180、再到 270 MPa，只能说明两个输出量的趋势不同。',
'检查尖角、点载荷和刚性固定边，然后按真实圆角与受力面积重建局部模型。拓扑重构前后还要比较质量、各工况位移和制造限制。峰值持续上升是排查线索，单凭三组数不能证明奇异性。',
'两栏分别标明单位，不能直接比较斜率大小。滑块选择相邻两次计算。',['网格级别','级',2,3,3,1],'mesh'],
['先验证试验台，再解释仿真偏差',
'在完整载荷路径上标出测力计、夹具、试件和位移计。如果位移表固定在机架上，读数可能同时包含夹具和试件的变形。先用刚性替代件估算夹具柔度，再决定是否修改材料参数。',
'模型预测挠度 0.40 mm，试验读到 0.55 mm，按实测值作分母，偏差约 −27.3%。若同载荷下夹具自身贡献 0.10 mm，可按串联线性假设扣除，试件位移为 0.45 mm，偏差变成 −11.1%。',
'如果拆装一次结果就变化很大，先查重复定位和预紧。若散布很小但均值持续偏离，再查模型边界或测量零点。保留原始读数、修正依据和复测次数，以便后来者复算。',
'灰色与橙色堆叠成位移表的总读数，蓝线为模型预测。只有共线且同载荷时才可这样扣除。',['夹具变形','mm',0,.2,.1,.01],'test'],
['先写淘汰条件，再讨论综合得分',
'把必须满足的指标单独列出来。只要有一项硬约束没有通过，就不能用其他优点抵消。对剩下的候选方案，再比较重量、可维护性、加工周期和成本。',
'示例要求关节输出至少 8 N·m，质量上限 500 g。A 方案为 9 N·m、480 g，B 为 12 N·m、560 g。按当前约束只有 A 合格。若整车允许分配 600 g，两者都可进入下一轮比较。',
'要追问扭矩是持续值还是短时峰值，质量是否包含线束和驱动器。把每个数标记为估算、仿真或实测。若决定依赖一个尚未验证的假设，优先做最可能改变结论的那项试验。',
'合格区位于扭矩下限上方、质量上限左侧。移动预算线观察候选方案何时进入合格区。',['质量上限','g',440,640,500,10],'review'],
['从接地点反推髋关节最吃力的姿态',
'把接地反力的作用线延长到髋部高度，取髋轴到作用线的垂直距离。腿长相同，伸直和向前探出时的力臂可以差很多。静态支撑工况应先找到最大的水平偏置。',
'若单腿承担 180 N 竖向反力，接地点距髋轴水平偏置 40 mm，所需平衡力矩为 7.2 N·m。偏置变成 120 mm，力矩升到 21.6 N·m。增加摆腿自由度若使轮端更外伸，就要重新核算原关节。',
'把平地、跨台阶和收腿三个位姿的接地点叠画。若存在切向地面力，还要加入它与髋轴高度构成的力矩。落地时另建动态工况，不能把单腿静载当作冲击载荷。',
'仅保留竖向地面反力。蓝色虚线是它的作用线，橙色线段为相对髋轴的有效力臂。',['水平偏置','mm',0,160,80,5],'jacobian'],
['带面滚动时，圆柱会平移还是旋转',
'先把两根手指视作平行、竖直的移动带面，记向上为正。若半径 R 的圆柱同时无滑移接触，左、右接触点速度分别为 V − ωR 和 V + ωR。相加得到中心平移速度，相减得到自转速度。',
'取半径 20 mm，左带向上 40 mm/s，右带向下 40 mm/s。中心理论速度为 0，角速度为 −2 rad/s，即顺时针转动。若两带都向上 40 mm/s，圆柱只平移。实际手指不平行时需重新投影。',
'在带面与圆柱上各贴一条标记，同时跟踪中心和转角。若带面走过的距离与接触点位移不符，检查法向夹紧力、带面变形和接触丢失。无滑移是待验证的假设。',
'左带固定向上 40 mm/s。橙色箭头为两侧带速，蓝色表示圆柱的理想运动趋势。',['右带速度','mm/s',-60,60,-40,5],'friction'],
['先画运动副，再读螺丝到底锁住了谁',
'对照 CN221968957U9 的权利要求 1 至 3，把底座与张紧轮盖看成固定组，把张紧轮轴与滑块看成移动组。第一滑槽给移动组导向，盖上的第二滑槽给螺丝让位。张紧轮仍可绕自身轴转动。',
'松开螺丝时，弹簧推动滑块移动，轮心位置随之变化。假设带轮两侧带段对称、每侧与水平夹角为 15°，两侧张力均为 40 N，沿对称轴的合力为 2 × 40 × sin 15° ≈ 20.7 N。此值是教学简图的静力结果。',
'锁紧后，滑块位置由连接保持。若运行后带变松，先检查滑块上的见证线是否相对底座移动。若位置没变，再检查皮带伸长、带轮偏斜和支座变形。图中忽略摩擦与扭簧力臂变化。',
'按专利动作原理简化为两段等张力带。接触区缩成一点，橙箭头表示两侧带段对张紧轮的合力。',['单侧偏转角','°',5,35,15,1],'belt'],
['用接触点和接触方向检查拇指对掌',
'把目标物放在掌坐标系中，先定期望接触点，再画拇指和食指指腹的法向。指尖能碰到同一点，只说明位置可达。若法向不利，施力时仍可能把圆柱挤出两指之间。',
'假设拇指末端对物体施加 8 N 的水平力。若力线到关节轴的垂直距离为 25 mm，关节抵抗这项载荷需要约 0.20 N·m。改变拇指根部布置，使力臂变为 40 mm，需求升至 0.32 N·m。',
'分别在捏取小件、包住大圆柱和掌内滚动的姿态上检查力臂。多关节时逐轴求力矩或使用雅可比转置；欠驱动结构还需把关节力矩映射回真实执行器并核对限位。',
'这是拇指的平面受力简图。只计一处水平接触力，虚线为该力作用线，蓝线标出力臂。',['垂直力臂','mm',10,50,25,1],'jacobian']
]


// SVGs are calculated from the same inputs as the values below each drawing.
function experiment(i,v){
  const ink='#243748',orange='#e55516',blue='#14708f',gray='#8396a3',soft='#e3eaf0',warm='#ffdeca',ice='#d7edf4',white='white'
  let svg='',a='',b=''
  const rad=Math.PI/180,cos=Math.cos,sin=Math.sin,abs=Math.abs,pi=Math.PI
  const f=(x,n=1)=>Number(x.toFixed(n)).toString()
  const path=(d,c=ink,w=2,fill='none',dash='')=>svg+=`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round"/>`
  const line=(x,y,X,Y,c=ink,w=2,dash='')=>path(`M${x} ${y}L${X} ${Y}`,c,w,'none',dash)
  const dot=(x,y,r=6,fill=white,c=ink,w=2)=>svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`
  const rect=(x,y,w,h,fill=soft,c=ink,r=2)=>svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="1.8"/>`
  const text=(x,y,t,c=ink,anchor='middle',size=16)=>svg+=`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="550">${t}</text>`
  const arrow=(x,y,X,Y,c=orange,w=3)=>{
    if(Math.hypot(X-x,Y-y)<2)return
    const r=Math.atan2(Y-y,X-x)
    line(x,y,X,Y,c,w)
    path(`M${X-11*cos(r-.42)} ${Y-11*sin(r-.42)}L${X} ${Y}L${X-11*cos(r+.42)} ${Y-11*sin(r+.42)}Z`,c,1,c)
  }
  const dash=(x,y,X,Y,c=gray)=>line(x,y,X,Y,c,1.6,'5 5')
  const pin=(x,y)=>{dot(x,y,9);dot(x,y,3,ink)}
  const rod=(x,y,X,Y,c=ink)=>{line(x,y,X,Y,c,11);pin(x,y);pin(X,Y)}
  const support=(x,y)=>{path(`M${x} ${y}l-14 20h28Z`,ink,2,soft);line(x-19,y+21,x+19,y+21);pin(x,y)}
  const axis=(x,y,X,Y,vert,horiz)=>{
    line(x,y,X,y,gray,1.6);line(x,y,x,Y,gray,1.6);text(x-8,Y-10,vert,gray,'start',15);text(X,y+24,horiz,gray,'end',15)
  }
  const split=()=>dash(260,26,260,198,'#c9d5de')
  const cols=(l,r)=>{a=l;b=r}
  const trace=(fn,c=blue,n=100)=>path(Array.from({length:n+1},(_,j)=>(j?'L':'M')+fn(j/n).join(' ')).join(''),c,3)
  switch(i){
    case 0:{
      const X=264-139*cos(v*rad),Y=164-139*sin(v*rad),N=300/sin(v*rad)
      line(67,164,264,164,'#cad5db',9);line(X,Y,264,164,ink,12);pin(X,Y);pin(67,164)
      arrow(264,164,264+65*cos(v*rad),164+65*sin(v*rad),blue)
      arrow(264,164,264,83);arrow(264,164,196,164,ink);pin(264,164)
      text(288,75,'300 N',orange);text(368,192,'轴力 N',blue)
      text(115,192,'水平杆');text(412,45,'斜杆 '+v+'°',blue)
      cols('斜杆压力　'+f(N)+' N','水平分量　'+f(N*cos(v*rad))+' N');break
    }
    case 1:{
      split()
      for(const [x,h,c] of [[129,10,blue],[391,v,orange]]){
        const H=h*5.4,W=1080/h
        rect(x-W/2,108-H/2,W,H,c===blue?ice:warm,c)
        for(const sign of [-1,1])line(x-W/2,108+sign*H/2,x+W/2,108+sign*H/2,orange,4)
        dash(x-99,108,x+99,108,blue);text(x,208,f(200/h)+' × '+h+' mm',c)
      }
      const I=200*v*v/12
      cols('I　'+f(I,0)+' mm⁴','端部挠度　'+f(50*200**3/(3*70000*I),3)+' mm');break
    }
    case 2:{
      axis(55,185,483,38,'净力 / N','时间 / ms')
      for(const [t,c] of [[20,blue],[v,orange]]){
        const x=55+7*t,y=185-1350/t
        path(`M55 185L${(55+x)/2} ${y}L${x} 185Z`,c,2.5,c+'18')
        dot((55+x)/2,y,4,c,c)
      }
      text(449,47,'基准 20 ms',blue,'end');text(449,71,'当前 '+v+' ms',orange,'end')
      cols('平均反力　'+f(98.1+20000/v)+' N','峰值反力　'+f(98.1+40000/v)+' N');break
    }
    case 3:{
      split()
      for(const [x,k,c] of [[126,300,blue],[393,v,orange]]){
        const h=k*.24
        dash(x,183,x,183-h);trace(t=>[x+24*sin(pi*t),183-t*h],c)
        support(x,183);pin(x,183-h);arrow(x,183-h-30,x,183-h-9)
        text(x+39,191-h/2,k+' mm',c,'start',15)
      }
      cols('理想临界力　'+f(pi*pi*200000*pi*6**4/64/v**2,0)+' N','相对 300 mm　'+f((300/v)**2,2)+' 倍');break
    }
    case 4:{
      const C=((2*v-50)+Math.sqrt((2*v-50)**2-2*(20/pi)**2))/4
      const x=75,y=113,X=x+C*3.8,r=20/pi*3.8,R=r*1.5
      const s=(R-r)/(X-x),k=Math.sqrt(1-s*s)
      for(const [u,z] of [[x,r],[X,R]]){
        dot(u,y,z,ice,blue,2);pin(u,y);dash(u,55,u,186)
      }
      for(const n of [-1,1])line(x-s*r,y+n*k*r,X-s*R,y+n*k*R,ink,4)
      path(`M${x-s*r} ${y-k*r}A${r} ${r} 0 0 0 ${x-s*r} ${y+k*r}`,ink,4)
      path(`M${X-s*R} ${y-k*R}A${R} ${R} 0 1 1 ${X-s*R} ${y+k*R}`,ink,4)
      line(x,178,X,178,orange);text((x+X)/2,202,'中心距 C',orange)
      text(x,40,'20 齿');text(X,40,'30 齿')
      cols('节线长　'+2*v+' mm','中心距　'+C.toFixed(2)+' mm');break
    }
    case 5:{
      dot(171,128,75,ice,blue);pin(171,128);dash(171,128,246,128)
      dot(246,128,5,ink);const len=v*14
      dash(246-len*Math.tan(20*rad),128,246-len*Math.tan(20*rad),128-len)
      arrow(246,128,246,128-len,blue);arrow(246,128,246-len*Math.tan(20*rad),128)
      arrow(246,128,246-len*Math.tan(20*rad),128-len,ink)
      text(140,33,'分度圆 Ø24');text(392,64,'切向力 Ft',blue);text(392,128,'径向力 Fr',orange);text(392,185,'压力角 20°')
      cols('切向力　'+f(2000*v/24)+' N','径向力　'+f(2000*v/24*Math.tan(20*rad))+' N');break
    }
    case 6:{
      axis(258,115,473,39,'扭矩','转角');line(45,115,258,115,gray);line(258,115,258,199,gray)
      const u=90*v*180/pi/100,h=25*v
      line(240-u,115+h,240,115,blue,4);line(276,115,276+u,115-h,blue,4);line(240,115,276,115,orange,6)
      text(174,76,'空程 0.4°',orange);dash(215,81,248,110)
      text(370,200,'输出端换向',blue)
      cols('单侧弹性角　'+f(u/90,2)+'°','总摆幅　'+f(.4+2*u/90,2)+'°');break
    }
    case 7:{
      const R=94,r=12*R/v,z=(R-r)/2
      dot(166,115,R,white,ink,8);dot(166,115,r,warm,orange)
      for(let j=0;j<3;j++){
        const t=j*2*pi/3-pi/2,X=166+(R-z)*cos(t),Y=115+(R-z)*sin(t)
        dot(X,Y,z,ice,blue);line(166,115,X,Y,gray,5);pin(X,Y)
      }
      pin(166,115)
      text(310,64,'固定齿圈　'+v+' 齿',ink,'start');text(310,115,'太阳轮　12 齿',orange,'start');text(310,166,'行星轮　'+(v-12)/2+' 齿',blue,'start')
      cols('减速比　'+(1+v/12)+' ∶ 1','输出转速　'+f(3000/(1+v/12))+' r/min');break
    }
    case 8:{
      const X=256+v*3
      rect(52,102,X-40,15,soft)
      support(76,118);support(256,118)
      arrow(76,144,76,144+v*.4,blue);arrow(256,168+v*.4,256,144,blue);arrow(X,66,X,90)
      text(76,80,'A',blue);text(228,44,'B',blue);text(X+27,35,'300 N',orange)
      line(76,198,256,198,gray);text(166,219,'跨距 60 mm')
      if(v>0){line(256,198,X,198,orange);text(Math.max(322,(256+X)/2),219,'e = '+v+' mm',orange)}
      cols('A 向下　'+5*v+' N','B 向上　'+(300+5*v)+' N');break
    }
    case 9:{
      axis(50,185,470,36,'力 / kN','分离力 / kN')
      path('M50 105L350 85L470 45',blue,3);path('M50 105L350 185H470',orange,3)
      dash(350,50,350,185);text(350,38,'张开临界点')
      text(153,74,'螺栓拉力',blue);text(161,164,'夹紧力',orange)
      const P=Math.max(4-.8*v,0)
      for(const [y,c] of [[P,orange],[P+v,blue]])dot(50+60*v,185-y*20,5,c)
      cols('螺栓拉力　'+f(P+v,2)+' kN','夹紧力　'+f(P,2)+' kN');break
    }
    case 10:{
      rect(65,40,390,50,white);rect(66,41,241,48,ice,blue);rect(308,41,115,48,warm,orange)
      text(185,72,'A');text(364,72,'B');text(258,27,'挡肩间距 H');text(444,111,'G')
      const z=154+v*810
      rect(z-97.2,147,194.4,22,ice,blue);dash(154,120,154,184,orange);dot(z,158,5,blue)
      text(154,206,'0 mm',orange);text(62,135,'干涉',orange);text(427,135,'间隙',blue)
      cols('最小间隙　'+f(v-.12,2)+' mm','最大间隙　'+f(v+.12,2)+' mm');break
    }
    case 11:{
      rect(285,21,32,190,soft);path('M285 55L221 94V136L285 175Z',ink,3,ice)
      rect(148,99,73,32,white);arrow(213,115,213+v*1.6,115)
      arrow(275,155,275,155-v*1.2,blue)
      text(376,120,'法向吸力',orange);text(170,43,'抗滑上限',blue);text(167,176,'有效直径 30 mm')
      cols('法向　'+f(.225*pi*v)+' N','抗滑上限　'+f(.09*pi*v)+' N');break
    }
    case 12:{
      const pts=[[154,171],[154,111],[294,111]]
      // A=(0,0), B=(0,30), C=(70,30). D is the lower circle intersection.
      const d=Math.hypot(70,30),u=(3600-6400+d*d)/(2*d),h=Math.sqrt(3600-u*u)
      pts[3]=[154+2*(70*u+30*h)/d,171-2*(30*u-70*h)/d]
      for(let j=0;j<4;j++)pts[j][1]-=54
      const labels=[[104,98],[224,37],[340,144],[126,173]]
      pts.forEach(([x,y],j)=>{rod(x,y,...pts[(j+1)%4],j===v-1?orange:ink);text(...labels[j],(j+1)+' · '+[30,70,80,60][j]+' mm',j===v-1?orange:ink)})
      cols('机架　'+[30,70,80,60][v-1]+' mm','机构　'+['双曲柄','曲柄摇杆','双摇杆','曲柄摇杆'][v-1]);break
    }
    case 13:{
      const X=169+146*cos(v*rad),Y=184-146*sin(v*rad)
      dash(78,Y,465,Y);rod(169,184,X,Y);pin(X,Y)
      dash(169,Y,169,184,blue);arrow(X+115,Y,X+14,Y)
      text(X+64,Y-12,'200 N',orange);text(144,205,'D');text(419,58,'γ = '+v+'°',blue)
      cols('有效力臂　'+f(60*sin(v*rad))+' mm','输出力矩　'+f(12*sin(v*rad),2)+' N·m');break
    }
    case 15:{
      axis(53,185,458,37,'推力 / N','行程 / mm')
      path(`M53 185V55L${53+10*v} ${55+.65*v}V185Z`,orange,2,warm)
      line(53,55,453,81,ink,3);text(116,47,'500 N');text(445,66,'400 N')
      cols('当前推力　'+f(500-2.5*v)+' N','已做功　'+f((500-1.25*v)*v/1000,2)+' J');break
    }
    case 16:{
      rect(58,64,170,103,ice,blue,14);rect(230,58,106,115,soft,ink,8)
      for(let j=0;j<5;j++)line(80+j*12,71,80+j*12,159,blue,3)
      rect(336,105,108,20,warm,orange);text(184,119,'转子',blue);text(283,119,'36 ∶ 1')
      text(141,43,v*36+' r/min',blue);text(397,85,v+' r/min',orange)
      arrow(363,154,450,154);text(377,194,'0.5 N·m',orange)
      cols('输出功率　'+f(v*pi/60,2)+' W','转子侧　'+f(v*pi/48,2)+' W');break
    }
    case 17:{
      split()
      for(const [x,c,ring] of [[126,blue,false],[390,orange,true]]){
        dot(x,101,v*.85,ring?white:ice,c,ring?9:2);pin(x,101);line(x,101,x+v*.85,101,c);text(x,207,ring?'薄环':'实心盘',c)
      }
      cols('盘　'+f(.2*v*v/1e6,6)+' kg·m²','环　'+f(.4*v*v/1e6,6)+' kg·m²');break
    }
    case 18:{
      axis(62,184,459,45,'实际位移 / μm','指令位移 / μm')
      dash(62,184,452,48,blue);path('M62 184H192L452 93',orange,3)
      const dx=40/(2**v)
      for(let s=0;s<60;s+=dx)dot(62+6.5*s,184-Math.max(s-20,0)*91/40,dx<2?1.7:3,orange,orange,1)
      text(126,162,'20 μm',orange);text(190,56,'理想响应',blue)
      cols('每步　'+f(dx,3)+' μm','等效空程　'+f(20/dx,1)+' 个微步');break
    }
    case 19:{
      for(const [j,t,c,name] of [[0,0,ink,'指令'],[1,4,blue,'转子'],[2,4+v,orange,'末端']]){
        const y=58+j*62,x=122+t*11
        text(62,y-6,name,c);path(`M98 ${y}H${x}v-28H466`,c,3);text(x+9,y+1,t+' ms',c,'start',15)
      }
      cols('指令到转子　4 ms','指令到末端　'+(v+4)+' ms');break
    }
    case 20:{
      const ext=2000*200/(40*v*1000)
      rect(62,51,26,132,gray);rect(88,93,228,50,soft);rect(316,93,ext*500,50,warm,orange)
      dash(316,61,316,173,ink);arrow(325+ext*500,118,480,118)
      text(198,122,'截面 40 mm²');text(380,46,'放大后的伸长量',orange);text(204,180,'原长 200 mm');text(439,148,'2 kN',orange)
      cols('名义应力　50 MPa','伸长　'+f(ext*1000,1)+' μm');break
    }
    case 21:{
      const x=415-v*7
      rect(83,43,332,140,soft);dot(x,113,21,white)
      dash(x,43,x,92,blue);dash(x,134,x,183,blue)
      for(const y of [92,134])line(x,y,415,y,orange,3)
      arrow(x,113,482,113);arrow(81,113,22,113,ink)
      line(x,26,415,26,gray);text((x+415)/2,20,'e')
      text(168,85,'板宽 20 mm');text(168,152,'孔径 6 mm')
      cols('孔边净距　'+(v-3)+' mm','平均剪应力　'+f(600/(4*(v-3)))+' MPa');break
    }
    case 22:{
      const r=v*12
      rect(75,29,370,169,soft,gray)
      path(`M110 168V${60+r}A${r} ${r} 0 0 1 ${110+r} 60H410V168Z`,ink,2,white)
      dot(110+r,60+r,r,ice,blue);line(110+r,60+r,110+r*.293,60+r*.293,orange,3)
      text(339,109,'内圆角 R'+f(v)+' mm');text(339,138,'腔深 24 mm',gray)
      cols('理论刀径上限　'+2*v+' mm','深径比下限　'+f(12/v,2));break
    }
    case 23:{
      axis(54,177,469,38,'标距 / mm','')
      const series=[100,102,104,v]
      trace(t=>[88+110*3*t,177-31*(series[Math.round(t*3)]-100)],blue,3)
      series.forEach((z,j)=>{const x=88+110*j,y=177-31*(z-100);dot(x,y,5,orange);text(x+10,y-13,f(z));text(x,205,['初始','加载','保持','卸载后'][j],gray)})
      cols('最大伸长率　4%','当前残余　'+f(v-100,1)+'%');break
    }
    case 24:{
      const y=81,def=v*.54
      dash(60,y,460,y)
      for(const fixed of [false,true]){
        trace(t=>{const s=Math.min(t,1-t);return [60+t*400,y+def*(fixed?s*s*(3-4*s):s*(3-4*s*s))]},fixed?orange:blue)
      }
      arrow(260,20,260,74);text(294,47,v+' N',orange);support(60,y);support(460,y)
      text(165,202,'简支 · 自由转动',blue);text(357,202,'固支 · 约束转动',orange)
      const val=v*300**3/(48*70000*2000)
      cols('简支　'+val.toFixed(3)+' mm','固支　'+(val/4).toFixed(3)+' mm');break
    }
    case 25:{
      split()
      for(const [x,c,vals,k,title] of [[55,blue,[.420,.450,.456],2100,'位移 / mm'],[310,orange,[120,180,270],.65,'峰值 / MPa']]){
        text(x+75,30,title,c);line(x-15,181,x+165,181,gray)
        trace(t=>[x+145*t,165-(vals[2*t]-vals[0])*k],c,2)
        vals.forEach((z,j)=>{const X=x+72.5*j,Y=165-(z-vals[0])*k;dot(X,Y,5,j===v-1?c:white,c);text(X,Y-15,z,c);text(X,204,['粗','中','细'][j],gray)})
      }
      cols('位移变化　'+(v===3?'1.32':'6.67')+'%','应力增幅　50%');break
    }
    case 26:{
      const z=125+(.55-v)*620
      text(90,87,'仿真');text(90,151,'实测')
      rect(125,59,248,41,ice,blue);rect(125,123,z-125,41,soft);if(v)rect(z,123,v*620,41,warm,orange);dash(373,39,373,187,blue)
      text(247,86,'0.40 mm',blue);text(226,150,'试件 '+f(.55-v,2)+' mm')
      text(385,211,'夹具 '+f(v,2)+' mm',orange)
      cols('试件位移　'+f(.55-v,2)+' mm','修正偏差　'+f((v-.15)/(.55-v)*100)+'%');break
    }
    case 27:{
      const z=56+2*(v-440)
      rect(56,35,z-56,100,'#d8eee6','#a0ccbd',0);axis(56,186,480,35,'扭矩 / N·m','质量 / g')
      dash(56,135,477,135,blue);line(z,34,z,186,orange,2)
      text(96,155,'8 N·m',blue)
      for(const [n,x,y] of [['A',136,115],['B',296,55]]){dot(x,y,6,x<=z?blue:orange);text(x+15,y+5,n)}
      cols('A　'+(v>=480?'通过':'超重'),'B　'+(v>=560?'通过':'超重'));break
    }
    case 28:{
      const x=128+v*1.25
      const dx=x-128,k=Math.sqrt(122**2-(dx**2+130**2)/4)/Math.hypot(dx,130)
      const X=128+dx/2+130*k,Y=111-dx*k
      line(51,207,474,207,gray);dot(x,176,30,soft)
      rod(128,46,X,Y);rod(X,Y,x,176,blue)
      dash(x,34,x,203,blue);arrow(x,201,x,126,orange)
      line(128,25,x,25,orange,3);text(83,53,'髋轴');text(425,155,'180 N',orange)
      cols('竖向反力　180 N','髋轴力矩　'+f(.18*v)+' N·m');break
    }
    case 29:{
      dot(260,115,70,ice,blue);pin(260,115)
      for(const [x,s] of [[175,40],[345,v]]){
        rect(x-15,33,30,164,soft,ink,14);arrow(x,115+s,x,115-s);text(x<250?92:428,120,s+' mm/s',orange)
      }
      const V=(v+40)/2,omega=(v-40)/40
      arrow(260,115+V*.65,260,115-V*.65,blue)
      if(abs(omega)>.001){
        const dir=omega>0?-1:1
        path(`M${260-35*dir} 80 Q260 47 ${260+35*dir} 80`,blue,2)
        arrow(260+23*dir,71,260+35*dir,80,blue,2)
      }
      cols('中心速度　'+f(V)+' mm/s','角速度　'+f(omega,2)+' rad/s');break
    }
    case 30:{
      const y=48+175*Math.tan(v*rad)
      rect(230,72,60,135,soft,gray);line(260,94,260,188,gray,12)
      for(const sign of [1,-1]){
        line(260,y,260+175*sign,48,ink,5)
        arrow(260+63*sign,y-63*Math.tan(v*rad),260+132*sign,y-132*Math.tan(v*rad),blue)
        text(260+160*sign,31,'40 N',blue)
      }
      dot(260,y,22,white);pin(260,y);arrow(260,y-5,260,y-5-145*sin(v*rad))
      text(377,196,'滑块导向槽',gray)
      cols('两侧张力各　40 N','竖向合力　'+f(80*sin(v*rad))+' N');break
    }
    case 31:{
      const y=191-v*3
      dot(341,y,37,ice,blue);dash(107,y,304,y,blue)
      rod(144,191,216,167);rod(216,167,304,y);line(107,y,107,191,blue,3)
      arrow(295,y,235,y);text(248,y-18,'8 N',orange);text(77,(y+191)/2+6,'力臂',blue)
      text(408,Math.max(y+6,33),'物体');text(165,218,'关节轴')
      cols('水平接触力　8 N','关节力矩　'+f(.008*v,3)+' N·m');break
    }
  }
  return {svg,a,b}
}

function referenceRow(i){
  const key=i===14?'four':designCases[i][6]
  const [name,url]=references[key]
  const extra=i===30?'原始依据为 CN221968957U9 权利要求 1–3。下列手册补充带传动原理。':''
  return `<div class="refRow">${extra}<span>延伸阅读</span><a href="${url}" target="_blank" rel="noopener">${name} ↗</a></div>`
}
function designLesson(t){
  const i=t.id,[heading,why,example,check,caption,control]=designCases[i]
  const [label,unit,min,max,value,step]=control
  return `<p class="lead">${t.q}</p><h2>设计思路</h2><p>${t.a}</p>
    <h3 class="principle">${heading}</h3><p>${why}</p>
    <figure class="exhibit">
      <div class="exhead"><span>图 ${chapterNo(i)}.1　·　交互示意</span><button id="exReset">恢复初值</button></div>
      <svg viewBox="0 0 520 230" id="exPlot" role="img" aria-label="${caption}"></svg>
      <div class="exStats" aria-live="polite"><strong></strong><strong></strong></div>
      <div class="exControl"><label for="exRange">${label}</label><input type="range" min="${min}" max="${max}" value="${value}" step="${step}" id="exRange"><output for="exRange"></output></div>
      <figcaption>${caption}</figcaption>
    </figure>
    <h2>算例与判断</h2><p class="exTag">以下为固定条件的教学算例，图中滑块可独立试算。</p>
    <div class="formula">${t.eq}</div><p>${example}</p>
    <h2>如何验证</h2><p>${check}</p>${referenceRow(i)}`
}
function mountDesign(i){
  const el=$('#exRange'),defaultValue=el.value,unit=designCases[i][5][1]
  function update(){
    const v=+el.value
    const {svg,a,b}=experiment(i,v)
    $('#exPlot').innerHTML=svg
    $('.exStats strong:first-child').textContent=a
    $('.exStats strong:last-child').textContent=b
    $('.exControl output').textContent=i===18?(2**v)+' 细分':v+(unit==='°'?'':' ')+unit
  }
  el.oninput=update
  $('#exReset').onclick=()=>{el.value=defaultValue;update()}
  update()
}
function linkageChart(d,angle){
  const x=a=>54+(a-75)*14.6,y=g=>186-g*1.72
  let svg=''
  for(const deg of [0,30,60,90]){
    svg+=`<path d="M54 ${y(deg)}H492" stroke="#cbd5de" stroke-dasharray="4 4"/><text x="43" y="${y(deg)+5}" text-anchor="end">${deg}°</text>`
  }
  for(const a of [75,80,85,90,95,100,105])svg+=`<text x="${x(a)}" y="211" text-anchor="middle">${a}°</text>`
  const points=Array.from({length:301},(_,i)=>75+i/10).map(a=>({a,...fourbar(a,d)}))
  const ok=points.filter(p=>p.C),end=ok.at(-1)
  const least=ok.reduce((a,b)=>a.gamma<b.gamma?a:b)
  const current=fourbar(angle,d)
  if(end.a<105)svg+=`<rect x="${x(end.a)}" y="31" width="${492-x(end.a)}" height="155" fill="#f66b2020"/>`
  svg+=`<polyline points="${ok.map(p=>x(p.a)+','+y(p.gamma)).join(' ')}" fill="none" stroke="#146d8b" stroke-width="3"/><path d="M${x(angle)} 31V186" stroke="#df5212" stroke-width="2"/>`
  if(current.C)svg+=`<circle cx="${x(angle)}" cy="${y(current.gamma)}" r="6" stroke="white" stroke-width="2" fill="#e75618"/>`
  $('#angleCurve').innerHTML=svg
  document.querySelectorAll('.curvePresets button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.base===d&&angle===105))
  const arm=60*Math.sin(least.gamma*Math.PI/180)
  $('#worstCase').textContent=ok.length===points.length?
    `最小传动角 ${least.gamma.toFixed(1)}°，出现在输入角 ${least.a}°。此处力臂 ${arm.toFixed(1)} mm，${arm<1e-8?'无法用有限轴力输出 6 N·m。':`要输出 6 N·m，BC 需要约 ${Math.round(6000/arm)} N 轴力。`}`:
    `最后一个能闭合的采样点为 ${end.a.toFixed(1)}°。再往后进入不可达区，原定行程不能完成。`
}
function chartPanel(){
  return `<h2>设计思路</h2>
  <p>轮腿在行程末端要克服同一负载时，连杆要多用多少力？先找出全行程内最小的传动角，再用对应的力臂反推轴力。下图和上方机构共用参数，横轴是输入角 α，纵轴是传动角 γ。</p>
  <figure class="exhibit"><div class="exhead"><span>图 4.3.2　·　传动角随输入角的变化</span></div>
  <svg id="angleCurve" viewBox="0 0 520 230" role="img" aria-label="横轴为输入角，纵轴为传动角，曲线显示可闭合的角度区间"></svg>
  <div class="curvePresets" role="group" aria-label="比较输入角 105° 时的机架长度">
    <span>α = 105° · 机架 AD</span>
    ${[108.89,120,140].map(d=>`<button type="button" data-base="${d}">${d} mm</button>`).join('')}
  </div>
  <div id="worstCase" aria-live="polite"></div>
  <figcaption>每 0.1° 计算一次。蓝线表示两杆所在直线的较小夹角，橙线跟随当前姿态，浅橙色区域无法闭合。</figcaption></figure>
  <p>试着让输出端在 α = 105° 时保持 6 N·m。机架长 108.89 mm 时，连杆约需 145 N。机架增至 120 mm 后，虽然仍能闭合，所需轴力已升到约 199 N。原因是有效力臂从约 41.5 mm 缩短到了 30.2 mm。</p>
  <p>如果现有杆件、销轴和驱动无法承担这部分增量，就要调整铰点位置或缩小工作区间。先写清楚“每个位置都能到达”和“每个位置都能输出所需力矩”这两条约束，然后再优化末端直线度。</p>`
}
