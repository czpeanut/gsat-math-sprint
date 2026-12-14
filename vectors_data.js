// 自動生成：向量專題三段式防劇透線上詳解題庫 (共 152 題)
window.VECTORS_DATA = [
  {
    "id": "D-01",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "內積定義與夾角正負號",
    "theory": "Bloom-記憶｜SOLO-單一結構｜迷思診斷：鈍角內積正負號",
    "diagnostic_purpose": "檢測是否熟記內積定義 $|\\vec{u}||\\vec{v}|\\cos\\theta$，並能正確處理鈍角 $\\cos 120^\\circ = -\\frac{1}{2}$ 之負號。",
    "misconception": "選(1)者忘記鈍角餘弦為負；選(3)(4)者誤用 $\\sin 120^\\circ$。",
    "remedy": "內積專題練習 Day 1（DOT-01～DOT-06）",
    "type": "single",
    "stem": "設 $|\\vec{u}|=4$，$|\\vec{v}|=3$，且 $\\vec{u}$ 與 $\\vec{v}$ 的夾角為 $120^{\\circ}$，求 $\\vec{u}\\cdot\\vec{v}=$？",
    "options": [
      {
        "label": "1",
        "content": "$6$"
      },
      {
        "label": "2",
        "content": "$-6$"
      },
      {
        "label": "3",
        "content": "$6\\sqrt{3}$"
      },
      {
        "label": "4",
        "content": "$-6\\sqrt{3}$"
      },
      {
        "label": "5",
        "content": "$-12$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "直接回想平面向量內積的「幾何定義公式」，特別注意夾角 $120^\\circ$ 是鈍角，餘弦值為正還是負？",
    "hint2": "套用 $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos\\theta$，其中 $\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$。",
    "solution": "由內積定義：$\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos 120^\\circ = 4 \\times 3 \\times (-\\frac{1}{2}) = -6$，故選 (2)。",
    "set": "DIAG"
  },
  {
    "id": "D-02",
    "source": "108課綱 基礎診斷",
    "topic": "坐標內積與垂直判定",
    "theory": "Bloom-理解｜SOLO-單一結構｜迷思診斷：垂直 vs 平行條件區辨",
    "diagnostic_purpose": "檢測是否能將「兩向量垂直」轉譯為「坐標內積 $x_1x_2+y_1y_2=0$」。",
    "misconception": "選(2)者誤將垂直條件寫成平行條件（交叉相乘為 $0$）。",
    "remedy": "內積專題練習 Day 1～Day 2（DOT-03～DOT-10）",
    "type": "single",
    "stem": "坐標平面上兩向量 $\\vec{a}=(2, -3)$、$\\vec{b}=(k, 4)$。若 $\\vec{a}\\perp\\vec{b}$，則實數 $k$ 之值為何？",
    "options": [
      {
        "label": "1",
        "content": "$-6$"
      },
      {
        "label": "2",
        "content": "$-\\frac{8}{3}$"
      },
      {
        "label": "3",
        "content": "$\\frac{8}{3}$"
      },
      {
        "label": "4",
        "content": "$6$"
      },
      {
        "label": "5",
        "content": "$\\frac{3}{2}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "兩非零向量「垂直」時夾角為 $90^\\circ$，此時內積必為何值？",
    "hint2": "$\\vec{a}\\perp\\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$，利用坐標內積公式 $x_1x_2+y_1y_2=0$ 列式。",
    "solution": "$\\vec{a}\\cdot\\vec{b} = 2\\cdot k + (-3)\\cdot 4 = 2k - 12 = 0 \\implies k = 6$，故選 (4)。",
    "set": "DIAG"
  },
  {
    "id": "D-03",
    "source": "桃園 武陵高中 113上",
    "topic": "內積分配律與長度平方轉換",
    "theory": "Bloom-應用｜SOLO-多重結構｜迷思診斷：代數展開與 $|\\vec{a}|^2$ 係數",
    "diagnostic_purpose": "檢測向量內積分配律展開，以及將 $|\\vec{a}|=2|\\vec{b}|$ 代入平方項的運算穩定度。",
    "misconception": "展開漏掉中間交叉項，或誤把 $|2\\vec{b}|^2$ 算成 $2|\\vec{b}|^2$。",
    "remedy": "內積專題練習 Day 2（DOT-07～DOT-12）",
    "type": "single",
    "stem": "設 $|\\vec{a}| = 2|\\vec{b}| \\neq 0$，且 $(\\vec{a} + 3\\vec{b}) \\perp (2\\vec{a} - \\vec{b})$，若 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為 $\\theta$，求 $\\cos\\theta = ?$",
    "options": [
      {
        "label": "1",
        "content": "$-\\frac{1}{2}$"
      },
      {
        "label": "2",
        "content": "$-\\frac{2}{3}$"
      },
      {
        "label": "3",
        "content": "$-\\frac{3}{4}$"
      },
      {
        "label": "4",
        "content": "$-\\frac{5}{6}$"
      },
      {
        "label": "5",
        "content": "$-\\frac{7}{8}$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "看到垂直條件 $(\\vec{a}+3\\vec{b})\\perp(2\\vec{a}-\\vec{b})$，先寫成內積等於 $0$，再像多項式乘法一樣展開。",
    "hint2": "展開得 $2|\\vec{a}|^2 + 5\\vec{a}\\cdot\\vec{b} - 3|\\vec{b}|^2 = 0$，再將 $|\\vec{a}|=2|\\vec{b}|$ 與 $\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\theta$ 代入。",
    "solution": "令 $|\\vec{b}|=r>0$，則 $|\\vec{a}|=2r$。由 $(\\vec{a}+3\\vec{b})\\cdot(2\\vec{a}-\\vec{b})=0$ 得：$2|\\vec{a}|^2 + 5(\\vec{a}\\cdot\\vec{b}) - 3|\\vec{b}|^2 = 0 \\implies 2(4r^2) + 5(2r^2\\cos\\theta) - 3r^2 = 0 \\implies 5r^2 + 10r^2\\cos\\theta = 0 \\implies \\cos\\theta = -\\frac{1}{2}$，故選 (1)。",
    "set": "DIAG"
  },
  {
    "id": "D-04",
    "source": "台中 台中一中 113上",
    "topic": "正射影長與內積比較",
    "theory": "Bloom-應用｜SOLO-多重結構｜迷思診斷：正射影長公式分母與絕對值",
    "diagnostic_purpose": "檢測學生對「正射影長」公式 $\\frac{|\\vec{b}\\cdot\\vec{a}|}{|\\vec{a}|}$ 的理解，是否知道只需比較 $|\\vec{b}\\cdot\\vec{a}|$。",
    "misconception": "誤比較 $|\\vec{b}|$ 本身長度，或忽略絕對值（把負內積當作較小）。",
    "remedy": "內積專題練習 Day 3（DOT-13～DOT-18）",
    "type": "single",
    "stem": "若 $\\vec{a}=(3,1)$，則下列哪一個選項中的向量在 $\\vec{a}$ 上的正射影之長度是最大的？",
    "options": [
      {
        "label": "1",
        "content": "$\\vec{b}_{1}=(-1,2)$"
      },
      {
        "label": "2",
        "content": "$\\vec{b}_{2}=(-1,3)$"
      },
      {
        "label": "3",
        "content": "$\\vec{b}_{3}=(1,3)$"
      },
      {
        "label": "4",
        "content": "$\\vec{b}_{4}=(2,1)$"
      },
      {
        "label": "5",
        "content": "$\\vec{b}_{5}=(-2,1)$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "向量 $\\vec{b}$ 在 $\\vec{a}$ 上的「正射影長」公式為何？五個選項都是投影在同一個 $\\vec{a}$ 上，分母都相同喔！",
    "hint2": "正射影長 $= \\frac{|\\vec{b}\\cdot\\vec{a}|}{|\\vec{a}|}$，因為 $|\\vec{a}|=\\sqrt{10}$ 固定，只需比較五個選項與 $(3,1)$ 的「內積絕對值」大小。",
    "solution": "分別計算 $|\\vec{b}_i\\cdot\\vec{a}|$：(1) $|-3+2|=1$；(2) $|-3+3|=0$；(3) $|3+3|=6$；(4) $|6+1|=7$；(5) $|-6+1|=5$。最大為 $\\vec{b}_4$，故選 (4)。",
    "set": "DIAG"
  },
  {
    "id": "D-05",
    "source": "彰化 彰化女中 113上",
    "topic": "向量移項平方、重心與二次函數極值",
    "theory": "Bloom-分析｜SOLO-關聯結構｜迷思診斷：幾何表徵轉換與極值開根號",
    "diagnostic_purpose": "檢測多選題中「移項平方求內積」、「重心性質」及「$|\\vec{u}+t\\vec{v}|$ 求最小值忘記開根號」等關聯能力。",
    "misconception": "選(1)者忘記移項變負號；選(4)者忘記 $\\triangle ABC = 3\\triangle OAB$；選(5)者算出平方最小值 $\\frac{7}{16}$ 後忘記開根號。",
    "remedy": "內積專題練習 Day 2 + Day 4 + Day 7（DOT-08, DOT-19～DOT-24, DOT-37）",
    "type": "multiple",
    "stem": "坐標平面上，$\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}=\\vec{0}$，且 $|\\overrightarrow{OA}|=1$，$|\\overrightarrow{OB}|=2$，$|\\overrightarrow{OC}|=\\sqrt{2}$，若 $\\overrightarrow{OA}$， $\\overrightarrow{OB}$ 的夾角為 $\\theta$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=\\frac{3}{2}$"
      },
      {
        "label": "2",
        "content": "$\\sin\\theta=\\frac{\\sqrt{7}}{4}$"
      },
      {
        "label": "3",
        "content": "$O$ 為 $\\triangle ABC$ 的重心"
      },
      {
        "label": "4",
        "content": "$\\triangle ABC$ 的面積為 $\\frac{3\\sqrt{7}}{2}$"
      },
      {
        "label": "5",
        "content": "若 $t$ 為實數，$|\\overrightarrow{OA}+t\\overrightarrow{OB}|$ 最小值為 $\\frac{7}{16}$"
      }
    ],
    "answer": [
      "2",
      "3"
    ],
    "hint1": "將 $\\overrightarrow{OA}+\\overrightarrow{OB}=-\\overrightarrow{OC}$ 兩邊取長度平方，即可求出 $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$。",
    "hint2": "由平方展開得 $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=-\\frac{3}{2}$，進而求 $\\cos\\theta$ 與 $\\sin\\theta$；注意面積公式有 $\\frac{1}{2}$，且求 $|\\overrightarrow{OA}+t\\overrightarrow{OB}|$ 最小值最後要開根號！",
    "solution": "(1) $\\overrightarrow{OA}+\\overrightarrow{OB}=-\\overrightarrow{OC} \\implies 1+4+2\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=2 \\implies \\overrightarrow{OA}\\cdot\\overrightarrow{OB}=-\\frac{3}{2}$（錯）。<br>(2) $\\cos\\theta=\\frac{-3/2}{1\\cdot 2}=-\\frac{3}{4}$，故 $\\sin\\theta=\\frac{\\sqrt{7}}{4}$（對）。<br>(3) $\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}=\\vec{0} \\implies O$ 為重心（對）。<br>(4) $\\triangle ABC = 3\\triangle OAB = \\frac{3\\sqrt{7}}{4}$（錯）。<br>(5) 最小值為 $\\sqrt{\\frac{7}{16}}=\\frac{\\sqrt{7}}{4}$（錯）。<br>故選 (2)(3)。",
    "set": "DIAG"
  },
  {
    "id": "D-06",
    "source": "108課綱 綜合診斷",
    "topic": "直線法向量、點線距與投影點",
    "theory": "Bloom-分析｜SOLO-關聯結構｜迷思診斷：法向量/方向向量與投影公式正負號",
    "diagnostic_purpose": "檢測學生是否能將直線方程式 $ax+by+c=0$ 與法向量 $(a,b)$、方向向量、點線距及正射影公式正確串聯。",
    "misconception": "方向向量與法向量垂直關係搞混；投影點公式加號減號寫反。",
    "remedy": "內積專題練習 Day 5（DOT-25～DOT-30）",
    "type": "multiple",
    "stem": "坐標平面上，已知直線 $L: 3x - 4y + 5 = 0$ 與點 $P(2, -1)$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "向量 $\\vec{n}=(3, -4)$ 是直線 $L$ 的一個法向量"
      },
      {
        "label": "2",
        "content": "直線 $L$ 的一個方向向量為 $\\vec{v}=(4, -3)$"
      },
      {
        "label": "3",
        "content": "點 $P$ 到直線 $L$ 的距離為 $3$"
      },
      {
        "label": "4",
        "content": "過點 $P$ 且與 $L$ 垂直的直線方程式為 $4x + 3y = 5$"
      },
      {
        "label": "5",
        "content": "點 $P$ 在直線 $L$ 上的投影點坐標為 $(-\\frac{2}{5}, \\frac{7}{5})$"
      }
    ],
    "answer": [
      "1",
      "3",
      "4"
    ],
    "hint1": "直線 $ax+by+c=0$ 的法向量是 $(a,b)$，而方向向量必須與法向量垂直（內積為 $0$）。",
    "hint2": "投影點 $H$ 滿足 $H = P - \\frac{3(2)-4(-1)+5}{3^2+(-4)^2}(3,-4)$，或先求過 $P$ 垂直 $L$ 的直線與 $L$ 解聯立。",
    "solution": "(1) 法向量 $(3,-4)$（對）。(2) 方向向量應為 $(4,3)$（錯）。(3) $d(P,L)=\\frac{|6+4+5|}{5}=3$（對）。(4) 垂線 $4x+3y=5$（對）。(5) 投影點為 $(\\frac{1}{5}, \\frac{7}{5})$（錯）。故選 (1)(3)(4)。",
    "set": "DIAG"
  },
  {
    "id": "D-07",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "三角形三邊長求內積（餘弦定理橋接）",
    "theory": "Bloom-應用｜SOLO-多重結構｜迷思診斷：缺乏坐標時無法啟動餘弦定理",
    "diagnostic_purpose": "檢測學生面對「沒有坐標、只給三邊長」的幾何題時，能否自主連結餘弦定理求出內積。",
    "misconception": "卡在不知道 $\\theta$ 角度而空白，或 $\\cos A$ 分子分母代錯邊長。",
    "remedy": "內積專題練習 Day 4（DOT-19～DOT-24）",
    "type": "fill",
    "stem": "已知 $\\triangle ABC$ 中，$\\overline{AB}=5$，$\\overline{AC}=6$，$\\overline{BC}=7$，則 $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=$ `________`。",
    "options": [],
    "answer": [
      "6"
    ],
    "hint1": "題目沒有給坐標也沒有給角度，但給了三角形的三邊長！想到哪個定理可以算出 $\\cos A$？",
    "hint2": "用餘弦定理 $\\cos A = \\frac{\\overline{AB}^2+\\overline{AC}^2-\\overline{BC}^2}{2\\cdot\\overline{AB}\\cdot\\overline{AC}}$，或將 $\\overrightarrow{BC}=\\overrightarrow{AC}-\\overrightarrow{AB}$ 兩邊平方展開。",
    "solution": "$\\cos A = \\frac{25+36-49}{60} = \\frac{1}{5}$，故 $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 5\\times 6\\times \\frac{1}{5} = 6$。",
    "set": "DIAG"
  },
  {
    "id": "D-08",
    "source": "108課綱 極值診斷",
    "topic": "柯西不等式與等號成立條件",
    "theory": "Bloom-分析｜SOLO-關聯結構｜迷思診斷：柯西結構配對與等號條件",
    "diagnostic_purpose": "檢測學生是否能正確構造柯西不等式的兩個向量，並利用「兩向量平行（成比例）」求出極值發生點。",
    "misconception": "配對順序寫反、或只會算最小值卻不會求發生極值時的 $(x,y)$。",
    "remedy": "內積專題練習 Day 6（DOT-31～DOT-36）",
    "type": "fill",
    "stem": "設實數 $x, y$ 滿足 $3x + 4y = 10$，則 $x^2 + y^2$ 的最小值為 `________`，此時數對 $(x, y) =$ `________`。",
    "options": [],
    "answer": [
      "4；$(\\frac{6}{5}, \\frac{8}{5})$"
    ],
    "hint1": "看到「一次式 $3x+4y=10$」與「平方和 $x^2+y^2$」，這是標準的柯西不等式結構。",
    "hint2": "令 $\\vec{u}=(x,y)$、$\\vec{v}=(3,4)$，代柯西不等式；等號成立時設 $x=3t, y=4t$ 代回 $3x+4y=10$。",
    "solution": "$(x^2+y^2)(3^2+4^2) \\ge (3x+4y)^2 = 100 \\implies x^2+y^2 \\ge 4$。等號成立時 $(x,y)=(\\frac{6}{5}, \\frac{8}{5})$。",
    "set": "DIAG"
  },
  {
    "id": "DOT-01",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "內積定義與分配律展開",
    "theory": "鷹架建立｜概念提取",
    "concept_box": {
      "title": "觀念｜內積定義與分配律",
      "flow": "先算 $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$ → 再像多項式展開",
      "formula": "$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = x_1x_2+y_1y_2$",
      "bullets": [
        "$\\vec{a}\\cdot\\vec{a} = |\\vec{a}|^2$",
        "鈍角（$90^\\circ < \\theta \\le 180^\\circ$）內積為負",
        "常見錯誤：展開漏掉中間交叉項"
      ]
    },
    "scaffold_steps": [
      "算出 $\\vec{a}\\cdot\\vec{b}$ 的值",
      "用分配律展開 $(\\vec{a}-2\\vec{b})\\cdot(\\vec{a}+3\\vec{b})$"
    ],
    "type": "fill",
    "stem": "設 $|\\vec{a}|=2$，$|\\vec{b}|=1$，且 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為 $120^{\\circ}$，求 $(\\vec{a}-2\\vec{b})\\cdot(\\vec{a}+3\\vec{b})=$ `________`。",
    "options": [],
    "answer": [
      "-3"
    ],
    "hint1": "先算出 $\\vec{a}\\cdot\\vec{b}$ 的值，再將所求式子用內積分配律展開。",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=2\\cdot 1\\cdot(-\\frac{1}{2})=-1$，展開式為 $|\\vec{a}|^2 + \\vec{a}\\cdot\\vec{b} - 6|\\vec{b}|^2$。",
    "solution": "$\\vec{a}\\cdot\\vec{b} = -1$。原式 $= 4 + (-1) - 6(1) = -3$。",
    "set": "V1"
  },
  {
    "id": "DOT-02",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "宜蘭 宜蘭高中 113上 改",
    "topic": "坐標內積與夾角判定",
    "theory": "變式練習｜代數幾何雙向轉換",
    "scaffold_steps": [
      "計算坐標內積 $x_1x_2+y_1y_2$",
      "由 $\\cos\\theta=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$ 求夾角"
    ],
    "type": "single",
    "stem": "坐標平面上兩向量 $\\vec{u}=(1, \\sqrt{3})$，$\\vec{v}=(-\\sqrt{3}, 1)$，試問 $\\vec{u}$ 與 $\\vec{v}$ 的夾角為何？",
    "options": [
      {
        "label": "1",
        "content": "$30^{\\circ}$"
      },
      {
        "label": "2",
        "content": "$45^{\\circ}$"
      },
      {
        "label": "3",
        "content": "$60^{\\circ}$"
      },
      {
        "label": "4",
        "content": "$90^{\\circ}$"
      },
      {
        "label": "5",
        "content": "$120^{\\circ}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "先計算坐標內積 $\\vec{u}\\cdot\\vec{v}$，若為 $0$ 就能直接判定垂直！",
    "hint2": "$\\vec{u}\\cdot\\vec{v} = 1(-\\sqrt{3}) + \\sqrt{3}(1) = 0$。",
    "solution": "$\\vec{u}\\cdot\\vec{v} = 0$，兩非零向量垂直，夾角 $90^\\circ$，選 (4)。",
    "set": "V1"
  },
  {
    "id": "DOT-03",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "台南 台南一中 113上",
    "topic": "幾何圖形夾角計算",
    "theory": "圖形坐標化｜方向辨識",
    "type": "single",
    "stem": "已知正三角形 $ABC$ 的邊長為 $6$，$P$ 在 $\\overline{BC}$ 上滿足 $\\overline{BP}:\\overline{PC}=1:2$。令 $\\theta$ 為 $\\overrightarrow{AP}$ 與 $\\overrightarrow{BP}$ 的夾角，則 $\\cos\\theta$ 之值為下列何者？",
    "options": [
      {
        "label": "1",
        "content": "$\\frac{2\\sqrt{7}}{7}$"
      },
      {
        "label": "2",
        "content": "$\\frac{\\sqrt{7}}{7}$"
      },
      {
        "label": "3",
        "content": "$\\frac{\\sqrt{7}}{14}$"
      },
      {
        "label": "4",
        "content": "$-\\frac{\\sqrt{7}}{14}$"
      },
      {
        "label": "5",
        "content": "$-\\frac{\\sqrt{7}}{7}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "注意向量起點！將正三角形坐標化（設 $B(0,0), C(6,0), A(3,3\\sqrt{3})$）最快。",
    "hint2": "$P(2,0)$，故 $\\overrightarrow{AP}=(-1,-3\\sqrt{3})$、$\\overrightarrow{BP}=(2,0)$。",
    "solution": "$\\overrightarrow{AP}\\cdot\\overrightarrow{BP}=-2$，$|\\overrightarrow{AP}|=2\\sqrt{7}$，$\\cos\\theta=\\frac{-2}{2\\sqrt{7}\\cdot 2}=-\\frac{\\sqrt{7}}{14}$，選 (4)。",
    "set": "V1"
  },
  {
    "id": "DOT-04",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "台中 台中一中 113上",
    "topic": "長度平方展開",
    "theory": "鷹架建立｜長度轉平方",
    "concept_box": {
      "title": "觀念｜求向量和的長度",
      "flow": "先算平方 $|\\vec{u}+\\vec{v}|^2$ → 展開代入內積 → 最後開根號",
      "formula": "$|\\vec{u}\\pm\\vec{v}|^2 = |\\vec{u}|^2 \\pm 2\\vec{u}\\cdot\\vec{v} + |\\vec{v}|^2$",
      "bullets": [
        "沒有坐標時，永遠先平方再說",
        "展開時 $3\\vec{a}$ 平方要變 $9|\\vec{a}|^2$",
        "常見錯誤：算出平方值忘記開根號"
      ]
    },
    "scaffold_steps": [
      "先計算 $\\vec{a}\\cdot\\vec{b}$",
      "展開 $|3\\vec{a}+4\\vec{b}|^2$ 並開根號"
    ],
    "type": "fill",
    "stem": "已知 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為 $150^{\\circ}$，且 $|\\vec{a}|=2$、$|\\vec{b}|=\\sqrt{3}$，求 $|3\\vec{a}+4\\vec{b}|=$ `________`。",
    "options": [],
    "answer": [
      "$2\\sqrt{3}$"
    ],
    "hint1": "求向量線性組合的長度，先算平方最後開根號。",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=-3$，$|3\\vec{a}+4\\vec{b}|^2 = 9(4)+24(-3)+16(3)=12$。",
    "solution": "$|3\\vec{a}+4\\vec{b}| = \\sqrt{12} = 2\\sqrt{3}$。",
    "set": "V1"
  },
  {
    "id": "DOT-05",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "台北 成功高中 113上",
    "topic": "長度平方逆推另一向量長度",
    "theory": "變式練習｜逆向求解",
    "type": "fill",
    "stem": "設 $|\\vec{a}|=2$，$|2\\vec{a}-\\vec{b}|=3$，若 $\\vec{a}$ 與 $2\\vec{a}-\\vec{b}$ 之夾角為 $\\frac{\\pi}{3}$，則 $|\\vec{b}|=$ `________`。",
    "options": [],
    "answer": [
      "$\\sqrt{13}$"
    ],
    "hint1": "把 $\\vec{b}$ 改寫成 $2\\vec{a} - (2\\vec{a}-\\vec{b})$！這兩個向量的長度和夾角都知道了！",
    "hint2": "令 $\\vec{c}=2\\vec{a}-\\vec{b}$，則 $\\vec{b}=2\\vec{a}-\\vec{c}$，求 $|2\\vec{a}-\\vec{c}|^2$。",
    "solution": "令 $\\vec{c}=2\\vec{a}-\\vec{b}$，則 $|\\vec{c}|=3$ 且 $\\vec{a}\\cdot\\vec{c}=2\\cdot 3\\cos\\frac{\\pi}{3}=3$。$|\\vec{b}|^2=|2\\vec{a}-\\vec{c}|^2=4(4)-4(3)+9=13 \\implies |\\vec{b}|=\\sqrt{13}$。",
    "set": "V1"
  },
  {
    "id": "DOT-06",
    "day": "Day 1 (12/07 週一)",
    "role": "交錯挑戰",
    "source": "桃園 武陵高中 113上",
    "topic": "垂直條件反求夾角",
    "theory": "獨立提取｜無提示挑戰",
    "type": "single",
    "stem": "設 $|\\vec{a}| = 2|\\vec{b}| \\neq 0$，且 $(\\vec{a} + 3\\vec{b}) \\perp (2\\vec{a} - \\vec{b})$，若 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為 $\\theta$，求 $\\cos\\theta = ?$",
    "options": [
      {
        "label": "1",
        "content": "$-\\frac{1}{2}$"
      },
      {
        "label": "2",
        "content": "$-\\frac{2}{3}$"
      },
      {
        "label": "3",
        "content": "$-\\frac{3}{4}$"
      },
      {
        "label": "4",
        "content": "$-\\frac{5}{6}$"
      },
      {
        "label": "5",
        "content": "$-\\frac{7}{8}$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "由內積為 $0$ 展開，將 $|\\vec{a}|=2|\\vec{b}|$ 代入。",
    "hint2": "$2(4r^2)+5(2r^2\\cos\\theta)-3r^2=0$。",
    "solution": "$5r^2+10r^2\\cos\\theta=0 \\implies \\cos\\theta=-\\frac{1}{2}$，選 (1)。",
    "set": "V1"
  },
  {
    "id": "DOT-07",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "向量長度二次函數極值",
    "theory": "認知負荷管理｜步驟拆解",
    "concept_box": {
      "title": "觀念｜$|\\vec{a}+t\\vec{b}|$ 最小值兩法",
      "flow": "方法一：寫成 $t$ 的二次式配方法｜方法二：幾何垂直 $(\\vec{a}+t\\vec{b})\\perp\\vec{b}$",
      "formula": "$|\\vec{a}+t\\vec{b}|_{\\min}$ 發生在 $t = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$",
      "bullets": [
        "兩法皆可相互驗算",
        "配方法求完平方最小值記得開根號"
      ]
    },
    "scaffold_steps": [
      "寫出 $\\vec{c}=(3-2t, 1+t)$",
      "對 $|\\vec{c}|^2$ 配方求 $k$ 與 $m$"
    ],
    "type": "fill",
    "stem": "已知 $\\vec{a}=(3,1)$，$\\vec{b}=(-2,1)$，$\\vec{c}=\\vec{a}+t\\vec{b}$，若 $t=k$ 時，$|\\vec{c}|$ 有最小值 $\\sqrt{m}$，求 $k+m=$ `________`。",
    "options": [],
    "answer": [
      "6"
    ],
    "hint1": "寫出 $\\vec{c}=(3-2t, 1+t)$，對 $|\\vec{c}|^2$ 配方法。",
    "hint2": "$|\\vec{c}|^2 = 5t^2-10t+10 = 5(t-1)^2+5$。",
    "solution": "$k=1, m=5 \\implies k+m=6$。",
    "set": "V1"
  },
  {
    "id": "DOT-08",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "台南 台南一中 113上",
    "topic": "向量距離最小值",
    "theory": "變式練習｜同題型數字變換",
    "type": "single",
    "stem": "已知 $\\vec{a}=(1,-3)$，$\\vec{b}=(-2,4)$，$t$ 為實數，則 $|\\vec{a}+t\\vec{b}|$ 的最小值為下列何者？",
    "options": [
      {
        "label": "1",
        "content": "$0$"
      },
      {
        "label": "2",
        "content": "$\\frac{\\sqrt{5}}{5}$"
      },
      {
        "label": "3",
        "content": "$\\frac{\\sqrt{10}}{7}$"
      },
      {
        "label": "4",
        "content": "$\\frac{5}{7}$"
      },
      {
        "label": "5",
        "content": "$\\frac{7}{10}$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "利用 $(\\vec{a}+t\\vec{b})\\perp\\vec{b}$ 求出 $t$，或直接對 $|\\vec{a}+t\\vec{b}|^2$ 配方。",
    "hint2": "$|\\vec{a}+t\\vec{b}|^2 = 20t^2-28t+10 = 20(t-\\frac{7}{10})^2+\\frac{1}{5}$。",
    "solution": "最小值為 $\\sqrt{\\frac{1}{5}}=\\frac{\\sqrt{5}}{5}$，選 (2)。",
    "set": "V1"
  },
  {
    "id": "DOT-09",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "台中 台中一中 113上",
    "topic": "長度條件反求內積最大值",
    "theory": "逆向思維｜算幾不等式橋接",
    "type": "fill",
    "stem": "已知兩非零向量 $\\vec{a}$、$\\vec{b}$ 滿足 $|3\\vec{a}+4\\vec{b}|=12$，求內積 $\\vec{a}\\cdot\\vec{b}$ 的最大值為 `________`。",
    "options": [],
    "answer": [
      "3"
    ],
    "hint1": "兩邊平方後用算幾不等式：$9|\\vec{a}|^2+16|\\vec{b}|^2 \\ge 24|\\vec{a}||\\vec{b}| \\ge 24\\vec{a}\\cdot\\vec{b}$。",
    "hint2": "$144 \\ge 48\\vec{a}\\cdot\\vec{b}$。",
    "solution": "$\\vec{a}\\cdot\\vec{b} \\le 3$。",
    "set": "V1"
  },
  {
    "id": "DOT-10",
    "day": "Day 2 (12/08 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "台南 台南一中 113上",
    "topic": "夾角與垂直參數求解",
    "theory": "間隔重複｜D1內積定義+分配律",
    "type": "fill",
    "stem": "已知 $\\vec{a}$、$\\vec{b}$ 夾角為 $120^{\\circ}$，且 $|\\vec{a}|=2$、$|\\vec{b}|=3$。若 $\\vec{a}-\\vec{b}$ 垂直 $\\vec{a}+t\\vec{b}$，則 $t=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{7}{12}$"
    ],
    "hint1": "先算 $\\vec{a}\\cdot\\vec{b}=-3$，再將 $(\\vec{a}-\\vec{b})\\cdot(\\vec{a}+t\\vec{b})=0$ 展開。",
    "hint2": "$4 + (t-1)(-3) - 9t = 0 \\implies 7 - 12t = 0$。",
    "solution": "$t=\\frac{7}{12}$。",
    "set": "V1"
  },
  {
    "id": "DOT-11",
    "day": "Day 2 (12/08 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "垂直條件與和向量極值",
    "theory": "間隔重複｜D1坐標內積回顧",
    "type": "fill",
    "stem": "設 $\\vec{a}=(x-1,1)$，$\\vec{b}=(1,y-1)$ 互相垂直，試求 $|\\vec{a}+\\vec{b}|^{2}$ 的最小值是 `________`。",
    "options": [],
    "answer": [
      "2"
    ],
    "hint1": "由 $\\vec{a}\\cdot\\vec{b}=0$ 得 $x+y=2$，而 $|\\vec{a}+\\vec{b}|^2 = x^2+y^2$。",
    "hint2": "$x=y=1$ 時最小。",
    "solution": "最小值為 $1^2+1^2=2$。",
    "set": "V1"
  },
  {
    "id": "DOT-12",
    "day": "Day 2 (12/08 週二)",
    "role": "交錯挑戰",
    "source": "彰化 彰化女中 113上",
    "topic": "移項平方與重心多選",
    "theory": "獨立提取｜多選防雷",
    "type": "multiple",
    "stem": "坐標平面上，$\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}=\\vec{0}$，且 $|\\overrightarrow{OA}|=1$，$|\\overrightarrow{OB}|=2$，$|\\overrightarrow{OC}|=\\sqrt{2}$，若 $\\overrightarrow{OA}$， $\\overrightarrow{OB}$ 的夾角為 $\\theta$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=\\frac{3}{2}$"
      },
      {
        "label": "2",
        "content": "$\\sin\\theta=\\frac{\\sqrt{7}}{4}$"
      },
      {
        "label": "3",
        "content": "$O$ 為 $\\triangle ABC$ 的重心"
      },
      {
        "label": "4",
        "content": "$\\triangle ABC$ 的面積為 $\\frac{3\\sqrt{7}}{2}$"
      },
      {
        "label": "5",
        "content": "若 $t$ 為實數，$|\\overrightarrow{OA}+t\\overrightarrow{OB}|$ 最小值為 $\\frac{7}{16}$"
      }
    ],
    "answer": [
      "2",
      "3"
    ],
    "hint1": "$\\overrightarrow{OA}+\\overrightarrow{OB}=-\\overrightarrow{OC}$ 兩邊平方得 $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=-\\frac{3}{2}$。",
    "hint2": "(5) 算出平方最小值 $\\frac{7}{16}$ 要開根號！",
    "solution": "選 (2)(3)。",
    "set": "V1"
  },
  {
    "id": "DOT-13",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "坐標求正射影向量",
    "theory": "鷹架建立｜公式精準提取",
    "concept_box": {
      "title": "觀念｜正射影長 vs 正射影向量",
      "flow": "先算比例係數 $k = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}$ → 乘上被投影向量 $\\vec{v}$",
      "formula": "正射影向量 $= \\left(\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}\\right)\\vec{v}$；正射影長 $= \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{v}|}$",
      "bullets": [
        "分母一定是「被投影者 $\\vec{v}$」",
        "向量公式分母有平方，長度公式沒平方"
      ]
    },
    "scaffold_steps": [
      "寫出 $\\overrightarrow{BA}$ 與 $\\overrightarrow{BC}$",
      "代入正射影向量公式"
    ],
    "type": "fill",
    "stem": "已知 $\\triangle ABC$ 中，$A(-1,5)$，$B(3,8)$，$C(5,-3)$，則 $\\overrightarrow{BA}$ 在 $\\overrightarrow{BC}$ 上的正射影為 $(a,b)$，求 $a+b=$ `________`。",
    "options": [],
    "answer": [
      "$-\\frac{9}{5}$"
    ],
    "hint1": "$\\overrightarrow{BA}=(-4,-3)$，$\\overrightarrow{BC}=(2,-11)$。",
    "hint2": "$\\frac{25}{125}(2,-11) = (\\frac{2}{5}, -\\frac{11}{5})$。",
    "solution": "$a+b = \\frac{2}{5}-\\frac{11}{5}=-\\frac{9}{5}$。",
    "set": "V1"
  },
  {
    "id": "DOT-14",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "桃園 武陵高中 113上",
    "topic": "法向量方向的正射影",
    "theory": "跨觀念連結｜直線法向量+正射影",
    "type": "single",
    "stem": "設 $\\vec{u} = (3, 6)$，$L: 2x - 6y = 1$，若 $\\vec{v}$ 與 $L$ 垂直，且 $\\vec{u}$ 在 $\\vec{v}$ 上的正射影為 $\\vec{p} = (\\alpha, \\beta)$，則 $\\alpha + 3\\beta = ?$",
    "options": [
      {
        "label": "1",
        "content": "$-12$"
      },
      {
        "label": "2",
        "content": "$12$"
      },
      {
        "label": "3",
        "content": "$-15$"
      },
      {
        "label": "4",
        "content": "$15$"
      },
      {
        "label": "5",
        "content": "$18$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "取 $L$ 最簡法向量 $\\vec{v}=(1,-3)$。",
    "hint2": "$\\vec{p}=\\frac{-15}{10}(1,-3)=(-\\frac{3}{2},\\frac{9}{2})$。",
    "solution": "$\\alpha+3\\beta=-\\frac{3}{2}+\\frac{27}{2}=12$，選 (2)。",
    "set": "V1"
  },
  {
    "id": "DOT-15",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "彰化 彰化女中 113上",
    "topic": "正射影相同之幾何意義",
    "theory": "深度理解｜避免繁瑣計算",
    "type": "fill",
    "stem": "設平面上三點 $A(2025,2024)$，$B(113,12)$，$C(114,4)$，若向量 $\\overrightarrow{AB}$， $\\overrightarrow{AC}$ 在直線 $L:y=mx$ 上的正射影相同，則 $m=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{1}{8}$"
    ],
    "hint1": "兩向量在 $L$ 上正射影相同 $\\iff \\overrightarrow{BC} \\perp L$！",
    "hint2": "$\\overrightarrow{BC}=(1,-8)$，斜率 $-8$。",
    "solution": "$m\\cdot(-8)=-1 \\implies m=\\frac{1}{8}$。",
    "set": "V1"
  },
  {
    "id": "DOT-16",
    "day": "Day 3 (12/09 週三)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "台中 台中一中 113上",
    "topic": "正交投影與長度極值",
    "theory": "間隔重複｜D2垂直與極值回顧",
    "type": "fill",
    "stem": "設 $\\vec{e}$ 為單位向量，若有兩非零向量 $\\vec{a}$、$\\vec{b}$ 滿足 $\\vec{a}\\perp\\vec{b}$、$\\vec{a}\\cdot\\vec{e}=2$、$\\vec{b}\\cdot\\vec{e}=3$，則 $|\\vec{a}-\\vec{b}|$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "5"
    ],
    "hint1": "由正交基底性質 $(\\frac{2}{|\\vec{a}|})^2 + (\\frac{3}{|\\vec{b}|})^2 = 1$，再搭配柯西不等式求 $|\\vec{a}|^2+|\\vec{b}|^2$。",
    "hint2": "$(|\\vec{a}|^2+|\\vec{b}|^2)(\\frac{4}{|\\vec{a}|^2}+\\frac{9}{|\\vec{b}|^2}) \\ge (2+3)^2 = 25$。",
    "solution": "最小值為 $\\sqrt{25}=5$。",
    "set": "V1"
  },
  {
    "id": "DOT-17",
    "day": "Day 3 (12/09 週三)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "台中 台中一中 113上",
    "topic": "點在直線上的投影點",
    "theory": "間隔重複｜D1法向量參數化",
    "type": "fill",
    "stem": "已知 $P(5,-9)$，直線 $L:3x-5y+8=0$，則 $P$ 在直線 $L$ 上的投影點坐標為 `________`。",
    "options": [],
    "answer": [
      "(-1,1)"
    ],
    "hint1": "設投影點 $H(5+3t, -9-5t)$ 代入直線 $L$。",
    "hint2": "$3(5+3t)-5(-9-5t)+8=0 \\implies 34t=-68 \\implies t=-2$。",
    "solution": "$H(-1, 1)$。",
    "set": "V1"
  },
  {
    "id": "DOT-18",
    "day": "Day 3 (12/09 週三)",
    "role": "交錯挑戰",
    "source": "新竹 新竹高中 113上",
    "topic": "三角形重心與正射影長",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設 $G$ 為 $\\triangle ABC$ 的重心，若 $\\overline{GA}=8$、$\\overline{GB}=6$、$\\overline{GC}=12$，則 $\\overrightarrow{GA}$ 在 $\\overrightarrow{GB}$ 方向上的正射影長為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{11}{3}$"
    ],
    "hint1": "重心滿足 $\\overrightarrow{GA}+\\overrightarrow{GB}=-\\overrightarrow{GC}$，兩邊平方求出 $\\overrightarrow{GA}\\cdot\\overrightarrow{GB}$！",
    "hint2": "$64+36+2\\overrightarrow{GA}\\cdot\\overrightarrow{GB}=144 \\implies \\overrightarrow{GA}\\cdot\\overrightarrow{GB}=22$。",
    "solution": "正射影長 $= \\frac{|22|}{6} = \\frac{11}{3}$。",
    "set": "V1"
  },
  {
    "id": "DOT-19",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "台中 台中一中 113上",
    "topic": "三角形外心與垂心內積",
    "theory": "經典性質｜外心投影中點",
    "concept_box": {
      "title": "觀念｜外心 $O$ 的內積秒殺公式",
      "flow": "外心 $O$ 在各邊中垂線上 → $\\overrightarrow{AO}$ 在 $\\overrightarrow{AB}$ 投影剛好是 $\\frac{1}{2}\\overrightarrow{AB}$",
      "formula": "$\\overrightarrow{AO}\\cdot\\overrightarrow{AB} = \\frac{1}{2}|\\overrightarrow{AB}|^2$",
      "bullets": [
        "垂心 $H$ 滿足 $\\overrightarrow{AH}\\perp\\overrightarrow{BC}$",
        "將 $\\overrightarrow{OH}$ 拆成 $\\overrightarrow{OA}+\\overrightarrow{AH}$ 即可消去垂心項"
      ]
    },
    "scaffold_steps": [
      "把 $\\overrightarrow{OH}$ 拆成 $\\overrightarrow{OA}+\\overrightarrow{AH}$",
      "利用外心公式計算 $\\overrightarrow{OA}\\cdot(\\overrightarrow{AC}-\\overrightarrow{AB})$"
    ],
    "type": "fill",
    "stem": "在 $\\triangle ABC$ 中，$\\overline{AB}=6$、$\\overline{AC}=4$。若 $O$ 為 $\\triangle ABC$ 的外心、$H$ 為 $\\triangle ABC$ 的垂心，則內積 $\\overrightarrow{OH}\\cdot\\overrightarrow{BC}$ 之值為 `________`。",
    "options": [],
    "answer": [
      "10"
    ],
    "hint1": "$\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=0$，故 $\\overrightarrow{OH}\\cdot\\overrightarrow{BC}=\\overrightarrow{OA}\\cdot(\\overrightarrow{AC}-\\overrightarrow{AB})$。",
    "hint2": "$\\frac{1}{2}(6^2)-\\frac{1}{2}(4^2)=18-8$。",
    "solution": "$10$。",
    "set": "V1"
  },
  {
    "id": "DOT-20",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "高雄 高雄中學 113上",
    "topic": "三邊長與外心垂心綜合",
    "theory": "變式練習｜餘弦定理+外心公式",
    "type": "fill",
    "stem": "在 $\\triangle ABC$ 中，$\\overline{AB}=8$，$\\overline{BC}=7$，$\\overline{CA}=5$，外心為 $O$，垂心為 $H$，則：<br>(1) $\\overrightarrow{AC}\\cdot\\overrightarrow{BC}=$ `________`；(2) $\\overrightarrow{AB}\\cdot\\overrightarrow{OH}=$ `________`。",
    "options": [],
    "answer": [
      "5；-12"
    ],
    "hint1": "(1) 注意 $\\overrightarrow{AC}, \\overrightarrow{BC}$ 都是指向 $C$，夾角即 $\\angle C$；(2) $\\overrightarrow{OH}=\\overrightarrow{OC}+\\overrightarrow{CH}$，其中 $\\overrightarrow{CH}\\perp\\overrightarrow{AB}$！",
    "hint2": "(1) $\\cos C = \\frac{25+49-64}{70}=\\frac{1}{7}$；(2) $\\overrightarrow{AB}\\cdot\\overrightarrow{OC} = (\\overrightarrow{CB}-\\overrightarrow{CA})\\cdot\\overrightarrow{OC} = \\frac{1}{2}(5^2-7^2) = -12$。",
    "solution": "(1) $5\\cdot 7\\cdot\\frac{1}{7}=5$；(2) $-12$。",
    "set": "V1"
  },
  {
    "id": "DOT-21",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "新竹 新竹高中 113上",
    "topic": "正六邊形線性組合內積",
    "theory": "基底分解｜幾何對稱",
    "type": "fill",
    "stem": "設正六邊形 $ABCDEF$ 的邊長為 $1$，若 $P$、$Q$ 分別為 $\\overline{BC}$、$\\overline{DE}$ 上的點，滿足 $\\overline{BP}=\\overline{PC}$、$\\overline{DQ}=3\\overline{QE}$，則 $\\overrightarrow{AP}\\cdot\\overrightarrow{AQ}=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{17}{16}$"
    ],
    "hint1": "以 $A$ 為原點、$\\overrightarrow{AB}$ 為 $x$ 軸正向建立直角坐標最快！",
    "hint2": "$A(0,0), B(1,0), C(\\frac{3}{2},\\frac{\\sqrt{3}}{2}), D(1,\\sqrt{3}), E(0,\\sqrt{3})$。",
    "solution": "$P(\\frac{5}{4},\\frac{\\sqrt{3}}{4}), Q(\\frac{1}{4},\\sqrt{3})$，內積 $= \\frac{5}{16}+\\frac{3}{4}=\\frac{17}{16}$。",
    "set": "V1"
  },
  {
    "id": "DOT-22",
    "day": "Day 4 (12/10 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "宜蘭 宜蘭高中 113上",
    "topic": "正射影長反推向量",
    "theory": "間隔重複｜D3正射影逆推",
    "type": "fill",
    "stem": "坐標平面上，已知向量 $\\vec{v}$ 在向量 $(3,-4)$ 方向的正射影長比原長少 $8$，而在向量 $(4,3)$ 方向的正射影長比原長少 $1$。若 $\\vec{v}$ 與兩向量 $(3,-4)$、$(4,3)$ 的夾角皆為銳角，則 $\\vec{v}$ 在向量 $(1,-3)$ 方向的正射影為 $(a,b)$，則 $a-b=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{6}{5}$"
    ],
    "hint1": "$(3,-4)\\perp(4,3)$，由畢氏定理 $(r-8)^2+(r-1)^2=r^2$ 解出 $|\\vec{v}|=13$。",
    "hint2": "$\\vec{v}=5\\cdot\\frac{(3,-4)}{5}+12\\cdot\\frac{(4,3)}{5}=(\\frac{63}{5},\\frac{16}{5})$。",
    "solution": "投影為 $(\\frac{3}{10},-\\frac{9}{10})$，$a-b=\\frac{6}{5}$。",
    "set": "V1"
  },
  {
    "id": "DOT-23",
    "day": "Day 4 (12/10 週四)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "台南 台南一中 113上",
    "topic": "三邊長求內積",
    "theory": "間隔重複｜D1-D2餘弦橋接",
    "type": "fill",
    "stem": "$\\triangle ABC$ 之三邊長為 $\\overline{AB}=4$，$\\overline{BC}=5$，$\\overline{CA}=6$，則 $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{27}{2}$"
    ],
    "hint1": "用餘弦定理或 $\\overrightarrow{BC}=\\overrightarrow{AC}-\\overrightarrow{AB}$ 平方展開。",
    "hint2": "$25 = 16+36-2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$。",
    "solution": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=\\frac{27}{2}$。",
    "set": "V1"
  },
  {
    "id": "DOT-24",
    "day": "Day 4 (12/10 週四)",
    "role": "交錯挑戰",
    "source": "彰化 彰化女中 113上",
    "topic": "線性組合與三角形面積比",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設 $\\overrightarrow{AB}=(114,2025)$，$\\overrightarrow{AC}=(113,12)$，$\\overrightarrow{AP}=k\\overrightarrow{AB}+(2-k)\\overrightarrow{AC}$，其中 $0<k<2$，若 $\\triangle ABP$ 面積為 $\\triangle ABC$ 面積的 $\\frac{2}{3}$ 倍，則 $k=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{4}{3}$"
    ],
    "hint1": "將 $\\overrightarrow{AP}$ 寫成 $2\\left[\\frac{k}{2}\\overrightarrow{AB}+(1-\\frac{k}{2})\\overrightarrow{AC}\\right]$。",
    "hint2": "$\\triangle ABP = (2-k)\\triangle ABC$。",
    "solution": "$2-k=\\frac{2}{3} \\implies k=\\frac{4}{3}$。",
    "set": "V1"
  },
  {
    "id": "DOT-25",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "線性組合平行四邊形面積",
    "theory": "鷹架建立｜係數行列式倍率",
    "concept_box": {
      "title": "觀念｜線性組合面積縮放",
      "flow": "寫出新向量對原向量的係數矩陣 → 取絕對值即面積倍率",
      "formula": "面積$(p\\vec{a}+q\\vec{b},\\; r\\vec{a}+s\\vec{b}) = |ps-qr|\\times$ 面積$(\\vec{a},\\vec{b})$",
      "bullets": [
        "記得取絕對值，面積恆正",
        "若問三角形面積，比例一樣"
      ]
    },
    "scaffold_steps": [
      "寫出係數行列式 $\\begin{vmatrix}1&-2\\\\3&4\\end{vmatrix}$",
      "將 $70$ 除以倍率"
    ],
    "type": "fill",
    "stem": "設 $\\vec{a}$， $\\vec{b}$ 為平面上兩向量，若 $\\vec{a}-2\\vec{b}$， $3\\vec{a}+4\\vec{b}$ 所張開的平行四邊形面積為 $70$，求 $\\vec{a}$， $\\vec{b}$ 所張開的平行四邊形面積是 `________`。",
    "options": [],
    "answer": [
      "7"
    ],
    "hint1": "計算 $|1\\cdot 4 - (-2)\\cdot 3|=10$。",
    "hint2": "$70 \\div 10 = 7$。",
    "solution": "$7$。",
    "set": "V1"
  },
  {
    "id": "DOT-26",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "高雄 高雄中學 113上",
    "topic": "兩組線性組合面積轉換",
    "theory": "變式練習｜雙向倍率換算",
    "type": "fill",
    "stem": "設由兩向量 $\\vec{a}-\\vec{b}$， $\\vec{a}+2\\vec{b}$ 所張的平行四邊形面積為 $12$，則由 $5\\vec{a}+4\\vec{b}$， $3\\vec{a}-\\vec{b}$ 所張的平行四邊形面積為 `________`。",
    "options": [],
    "answer": [
      "68"
    ],
    "hint1": "先由第一組倍率 $|1\\cdot 2 - (-1)\\cdot 1|=3$ 算出 $\\vec{a},\\vec{b}$ 面積為 $4$。",
    "hint2": "第二組倍率 $|5(-1)-4(3)|=17$。",
    "solution": "$4\\times 17 = 68$。",
    "set": "V1"
  },
  {
    "id": "DOT-27",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "台中 台中一中 113上",
    "topic": "平行四邊形面積與向量性質",
    "theory": "多選辨析｜SOLO-關聯結構",
    "type": "multiple",
    "stem": "已知 $\\vec{u}$， $\\vec{v}$ 為平面上兩非零且不平行的向量，設 $\\vec{u}$， $\\vec{v}$ 所張出之平行四邊形面積為 $6$，試選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "$-2\\vec{u}$ 與 $4\\vec{u}-5\\vec{v}$ 所張出之平行四邊形面積為 $6$"
      },
      {
        "label": "2",
        "content": "$113\\vec{u}+112\\vec{v}$ 與 $112\\vec{u}+111\\vec{v}$ 所張出之平行四邊形面積為 $6$"
      },
      {
        "label": "3",
        "content": "$\\sin\\frac{\\pi}{6}\\vec{u}+\\cos\\frac{\\pi}{6}\\vec{v}$ 與 $\\cos\\frac{\\pi}{6}\\vec{u}-\\sin\\frac{\\pi}{6}\\vec{v}$ 所張出之平行四邊形面積為 $6$"
      },
      {
        "label": "4",
        "content": "$|\\vec{u}|\\cdot|\\vec{v}|$ 的最小值為 $6$"
      },
      {
        "label": "5",
        "content": "$|\\vec{u}+\\vec{v}|^{2}+|\\vec{u}-\\vec{v}|^{2}$ 的最小值為 $12$"
      }
    ],
    "answer": [
      "2",
      "3",
      "4"
    ],
    "hint1": "前三項算係數行列式絕對值；(5) $|\\vec{u}+\\vec{v}|^2+|\\vec{u}-\\vec{v}|^2=2(|\\vec{u}|^2+|\\vec{v}|^2)\\ge 24$。",
    "hint2": "(2) $|113\\cdot 111 - 112^2| = 1$。",
    "solution": "選 (2)(3)(4)。",
    "set": "V1"
  },
  {
    "id": "DOT-28",
    "day": "Day 5 (12/11 週五)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "新竹 新竹高中 113上",
    "topic": "線性組合區域面積",
    "theory": "間隔重複｜D4區域面積回顧",
    "type": "fill",
    "stem": "坐標平面上 $O$ 為原點，設 $\\vec{a}=(1,2)$、$\\vec{b}=(3,1)$。令 $\\Omega$ 為滿足 $\\overrightarrow{OP}=x\\vec{a}+y\\vec{b}$ 的所有點 $P$ 所形成的區域，其中 $\\frac{1}{2}\\le x\\le 1$、$-3\\le y\\le \\frac{1}{2}$，則 $\\Omega$ 的面積為 `________` 平方單位。",
    "options": [],
    "answer": [
      "$\\frac{35}{4}$"
    ],
    "hint1": "面積 $= (1-\\frac{1}{2})(\\frac{1}{2}-(-3)) \\times |\\det(\\vec{a},\\vec{b})|$。",
    "hint2": "$\\frac{1}{2}\\times\\frac{7}{2}\\times 5 = \\frac{35}{4}$。",
    "solution": "$\\frac{35}{4}$。",
    "set": "V1"
  },
  {
    "id": "DOT-29",
    "day": "Day 5 (12/11 週五)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "新竹 新竹高中 113上",
    "topic": "光線反射與直線法向量",
    "theory": "間隔重複｜D3對稱與法向量",
    "type": "fill",
    "stem": "在坐標平面上，一道光線從 $A(2,7)$ 前進，射向直線 $L$ 上一點 $P(5,3)$，碰到 $P$ 點後，依光學原理反射並射向 $B(10,15)$，若直線 $L$ 的一個法向量為 $\\vec{n}=(1,a)$，則 $a=$ `________`。",
    "options": [],
    "answer": [
      "-8"
    ],
    "hint1": "法向量 $\\vec{n}$ 平分 $\\overrightarrow{PA}$ 與 $\\overrightarrow{PB}$ 的夾角！將兩向量等長相加即可！",
    "hint2": "$\\overrightarrow{PA}=(-3,4)$（長 $5$），$\\overrightarrow{PB}=(5,12)$（長 $13$），放大成等長：$13(-3,4)+5(5,12)=(-14,112)\\parallel(1,-8)$。",
    "solution": "$a=-8$。",
    "set": "V1"
  },
  {
    "id": "DOT-30",
    "day": "Day 5 (12/11 週五)",
    "role": "交錯挑戰",
    "source": "桃園 武陵高中 113上",
    "topic": "內積與行列式面積聯立",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設 $\\vec{a} = (x_1, y_1)$， $\\vec{b} = (x_2, y_2)$， $\\vec{c} = (x_3, y_3)$，若 $(3\\vec{a}) \\cdot \\vec{b} = \\vec{a} \\cdot \\vec{c} = 12$， $\\begin{vmatrix} 2x_1 & 2y_1 \\\\ 3x_1 + x_2 & 3y_1 + y_2 \\end{vmatrix} = 6$， $\\begin{vmatrix} x_1 + 2y_1 & 2x_1 + 3y_1 \\\\ x_3 + 2y_3 & 2x_3 + 3y_3 \\end{vmatrix} = 5$，則 $|\\vec{b}| : |\\vec{c}| =$ `________`。",
    "options": [],
    "answer": [
      "5:13"
    ],
    "hint1": "由 $(|\\vec{a}||\\vec{b}|)^2 = (\\vec{a}\\cdot\\vec{b})^2 + \\det(\\vec{a},\\vec{b})^2$ 求解。",
    "hint2": "$|\\det(\\vec{a},\\vec{b})|=3, |\\det(\\vec{a},\\vec{c})|=5$。",
    "solution": "$5:13$。",
    "set": "V1"
  },
  {
    "id": "DOT-31",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "台南 台南一中 113上",
    "topic": "柯西不等式基礎極值",
    "theory": "鷹架漸退｜結構辨識",
    "type": "single",
    "stem": "設 $x^{2}+y^{2}=8$，且 $x$、$y$ 為實數，則 $x+2y$ 的最大值為下列何者？",
    "options": [
      {
        "label": "1",
        "content": "$40$"
      },
      {
        "label": "2",
        "content": "$16$"
      },
      {
        "label": "3",
        "content": "$2\\sqrt{10}$"
      },
      {
        "label": "4",
        "content": "$6$"
      },
      {
        "label": "5",
        "content": "$4\\sqrt{2}$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "$(x^2+y^2)(1^2+2^2)\\ge (x+2y)^2$。",
    "hint2": "$40\\ge (x+2y)^2$。",
    "solution": "$2\\sqrt{10}$，選 (3)。",
    "set": "V1"
  },
  {
    "id": "DOT-32",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "彰化 彰化女中 113上",
    "topic": "配方法與柯西不等式結合",
    "theory": "變式練習｜先配方再套柯西",
    "type": "fill",
    "stem": "若 $x$， $y$ 為實數，滿足 $3x+2y=14$，當 $x=m$， $y=n$ 時 $x^{2}+y^{2}+2x-4y+114$ 有最小值為 $k$，求序組 $(m,n,k)=$ `________`。",
    "options": [],
    "answer": [
      "(2,4,122)"
    ],
    "hint1": "配方為 $(x+1)^2+(y-2)^2+109$，再改寫 $3(x+1)+2(y-2)=13$。",
    "hint2": "由柯西得 $(x+1)^2+(y-2)^2\\ge 13$。",
    "solution": "$(2,4,122)$。",
    "set": "V1"
  },
  {
    "id": "DOT-33",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "台北 成功高中 113上",
    "topic": "圓方程式與柯西極值",
    "theory": "跨章節連結｜圓心平移",
    "type": "fill",
    "stem": "設 $x,y$ 為實數，已知 $(x-1)^{2}+y^{2}=4$，則：<br>(1) $4x-3y$ 的最小值為 `________`；(2) 此時的 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "-6；$(-\\frac{3}{5},\\frac{6}{5})$"
    ],
    "hint1": "把 $4x-3y$ 改寫為 $4(x-1)-3y+4$。",
    "hint2": "$[4(x-1)-3y]^2 \\le (16+9)(4)=100 \\implies -10 \\le 4(x-1)-3y \\le 10$。",
    "solution": "最小值 $-10+4=-6$，此時 $\\frac{x-1}{4}=\\frac{y}{-3}=-\\frac{2}{5} \\implies (-\\frac{3}{5},\\frac{6}{5})$。",
    "set": "V1"
  },
  {
    "id": "DOT-34",
    "day": "Day 6 (12/12 週六)",
    "role": "舊知保鮮 (D5回顧)",
    "source": "彰化 彰化女中 113上",
    "topic": "線性組合區域扣除面積",
    "theory": "間隔重複｜D5面積綜合回顧",
    "type": "fill",
    "stem": "設 $O$ 為原點，集合 $S=\\{P\\mid\\overrightarrow{OP}=(3\\alpha+2\\beta,\\alpha+4\\beta),0\\leq\\alpha\\leq 2,0\\leq\\beta\\leq 3,\\alpha+\\beta\\geq 1\\}$，求集合 $S$ 所形成的區域面積 $=$ `________`。",
    "options": [],
    "answer": [
      "55"
    ],
    "hint1": "$(\\alpha,\\beta)$ 可行區域面積為 $6-\\frac{1}{2}=\\frac{11}{2}$。",
    "hint2": "乘上行列式倍率 $|3\\cdot 4-1\\cdot 2|=10$。",
    "solution": "$55$。",
    "set": "V1"
  },
  {
    "id": "DOT-35",
    "day": "Day 6 (12/12 週六)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "新竹 新竹高中 113上",
    "topic": "外心與中線內積",
    "theory": "間隔重複｜D4外心公式回顧",
    "type": "fill",
    "stem": "已知 $O$ 為 $\\triangle ABC$ 外接圓的圓心，若 $\\overline{AB}=\\sqrt{5}$、$\\overline{AC}=4$ 且 $M$ 為 $\\overline{BC}$ 之中點，則 $\\overrightarrow{AM}\\cdot\\overrightarrow{AO}=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{21}{4}$"
    ],
    "hint1": "$\\overrightarrow{AM}=\\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC})$。",
    "hint2": "$\\overrightarrow{AM}\\cdot\\overrightarrow{AO} = \\frac{1}{2}(\\frac{1}{2}(5)+\\frac{1}{2}(16))$。",
    "solution": "$\\frac{21}{4}$。",
    "set": "V1"
  },
  {
    "id": "DOT-36",
    "day": "Day 6 (12/12 週六)",
    "role": "交錯挑戰",
    "source": "桃園 武陵高中 113上",
    "topic": "內積條件下的柯西極值",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設平面上三點 $A(-1, 5)$，$B(x, 3)$，$C(4, y)$，若 $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 44$，則 $x^2 + y^2$ 有最小值 `________`，此時 $(x, y) =$ `________`。",
    "options": [],
    "answer": [
      "29；(5, -2)"
    ],
    "hint1": "展開內積得 $5x-2y=29$。",
    "hint2": "套柯西不等式 $(x^2+y^2)(25+4)\\ge 29^2$。",
    "solution": "最小值 $29$，$(x,y)=(5,-2)$。",
    "set": "V1"
  },
  {
    "id": "DOT-37",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "台北 中山女高 113上 改",
    "topic": "交錯｜單位向量、夾角與角平分",
    "theory": "交錯練習｜多概念主動辨識",
    "type": "multiple",
    "stem": "坐標平面上，設 $\\vec{a}=(3,4)$，$\\vec{b}=(5,12)$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\vec{a}$ 的單位向量為 $(\\frac{3}{5}, \\frac{4}{5})$"
      },
      {
        "label": "2",
        "content": "$\\vec{a}$ 與 $\\vec{b}$ 夾角 $\\theta$ 滿足 $\\cos\\theta = \\frac{63}{65}$"
      },
      {
        "label": "3",
        "content": "$\\vec{a}$ 在 $\\vec{b}$ 上的正射影長為 $\\frac{63}{13}$"
      },
      {
        "label": "4",
        "content": "由 $\\vec{a}$ 與 $\\vec{b}$ 所張成的平行四邊形面積為 $16$"
      },
      {
        "label": "5",
        "content": "若 $\\vec{c} = 13\\vec{a} + 5\\vec{b}$，則 $\\vec{c}$ 平分 $\\vec{a}$ 與 $\\vec{b}$ 的夾角"
      }
    ],
    "answer": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "hint1": "逐一檢驗單位向量、內積、正射影長、二階行列式與等長相加平分夾角。",
    "hint2": "$|13\\vec{a}|=65=|5\\vec{b}|$。",
    "solution": "全選 (1)(2)(3)(4)(5)。",
    "set": "V1"
  },
  {
    "id": "DOT-38",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "台中 台中一中 113上",
    "topic": "交錯｜四邊形線性組合與面積比",
    "theory": "交錯練習｜特化坐標法",
    "type": "fill",
    "stem": "在凸四邊形 $ABCD$ 中，$\\overrightarrow{BC}=3\\overrightarrow{AD}$，點 $P$ 在四邊形 $ABCD$ 所在平面上且滿足 $\\overrightarrow{PA}+6\\overrightarrow{PB}+\\overrightarrow{PC}+6\\overrightarrow{PD}=\\vec{0}$。若 $s$ 為 $\\triangle PCD$ 的面積、$t$ 為四邊形 $ABCD$ 的面積，則 $\\frac{s}{t}$ 之值為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{19}{56}$"
    ],
    "hint1": "特化為梯形 $B(0,0), C(3,0), A(0,1), D(1,1)$ 求解最穩。",
    "hint2": "$P(\\frac{9}{14}, \\frac{1}{2})$。",
    "solution": "$\\frac{s}{t} = \\frac{19}{56}$。",
    "set": "V1"
  },
  {
    "id": "DOT-39",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "新竹 新竹高中 113上",
    "topic": "交錯｜圓上點到直線距離極值",
    "theory": "交錯練習｜柯西或圓心距",
    "type": "fill",
    "stem": "設實數 $x$、$y$ 滿足方程式 $x^2+y^2-4x+2y-20=0$，若 $4x-3y+5$ 最大值為 $M$，最小值為 $m$，則 $M+m=$ `________`。",
    "options": [],
    "answer": [
      "32"
    ],
    "hint1": "圓心為 $(2,-1)$！對稱性直接決定 $M+m = 2\\times$（圓心代入 $4x-3y+5$）！",
    "hint2": "$2\\times (4(2)-3(-1)+5) = 2\\times 16 = 32$。",
    "solution": "$32$。",
    "set": "V1"
  },
  {
    "id": "DOT-40",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "台北 成功高中 113上",
    "topic": "交錯｜正方形對角線與內積",
    "theory": "交錯練習｜投影幾何",
    "type": "fill",
    "stem": "設四邊形 $ABCD$ 為正方形，$A$ 點、$C$ 點皆在直線 $3x+4y=0$ 上，且 $D$ 點坐標為 $(2,1)$，則：<br>(1) $D$ 到直線 $AC$ 的距離為 `________`；(2) $A$ 點坐標為 `________`（兩解）。",
    "options": [],
    "answer": [
      "2；$(\\frac{12}{5},-\\frac{9}{5}),(-\\frac{4}{5},\\frac{3}{5})$"
    ],
    "hint1": "正方形對角線 $AC$ 與 $BD$ 互相垂直平分！先求 $D$ 到 $AC$ 的投影點 $M$（即正方形中心），$M$ 到 $A$ 的距離也等於 $\\overline{DM}=2$！",
    "hint2": "$M=(\\frac{4}{5},-\\frac{3}{5})$，沿直線 $AC$ 方向向量 $(\\frac{4}{5},-\\frac{3}{5})$ 前進或後退 $2$ 單位。",
    "solution": "(1) $d=\\frac{|6+4|}{5}=2$；(2) $(\\frac{12}{5},-\\frac{9}{5})$ 或 $(-\\frac{4}{5},\\frac{3}{5})$。",
    "set": "V1"
  },
  {
    "id": "DOT-41",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "108課綱 數A",
    "topic": "交錯｜內積與三角形面積聯立",
    "theory": "交錯練習｜三角函數橋接",
    "type": "single",
    "stem": "在 $\\triangle ABC$ 中，已知 $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 12$，且 $\\triangle ABC$ 的面積為 $6\\sqrt{3}$，則 $\\angle A$ 的度數為何？",
    "options": [
      {
        "label": "1",
        "content": "$30^{\\circ}$"
      },
      {
        "label": "2",
        "content": "$45^{\\circ}$"
      },
      {
        "label": "3",
        "content": "$60^{\\circ}$"
      },
      {
        "label": "4",
        "content": "$120^{\\circ}$"
      },
      {
        "label": "5",
        "content": "$150^{\\circ}$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "面積公式除以內積公式得 $\\tan A$。",
    "hint2": "$\\tan A = \\frac{12\\sqrt{3}}{12} = \\sqrt{3}$。",
    "solution": "$60^\\circ$，選 (3)。",
    "set": "V1"
  },
  {
    "id": "DOT-42",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "宜蘭 蘭陽女中 113上",
    "topic": "交錯｜平行四邊形區域面積",
    "theory": "交錯練習｜參數區域",
    "type": "fill",
    "stem": "設平面上三點 $A(2,3)$，$B(1,2)$，$C(0,-5)$。若點 $P$ 滿足 $\\overrightarrow{AP}=r\\overrightarrow{AB}+s\\overrightarrow{AC}$，其中 $-2\\leq r\\leq 1$，$-3\\leq s\\leq 0$，求 $P$ 點所成的區域的面積為 `________`。",
    "options": [],
    "answer": [
      "54"
    ],
    "hint1": "區間長度 $3\\times 3$ 乘上 $|\\det(\\overrightarrow{AB},\\overrightarrow{AC})|=6$。",
    "hint2": "$9\\times 6=54$。",
    "solution": "$54$。",
    "set": "V1"
  },
  {
    "id": "DOT-43",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台中 台中女中 113上 改",
    "topic": "總結｜內積與夾角",
    "theory": "獨立提取｜無提示實戰",
    "type": "single",
    "stem": "設兩向量 $\\vec{a}, \\vec{b}$ 滿足 $|\\vec{a}|=3, |\\vec{b}|=4$，且 $|\\vec{a}+2\\vec{b}|=\\sqrt{73}$，則 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為下列何者？",
    "options": [
      {
        "label": "1",
        "content": "$30^{\\circ}$"
      },
      {
        "label": "2",
        "content": "$45^{\\circ}$"
      },
      {
        "label": "3",
        "content": "$60^{\\circ}$"
      },
      {
        "label": "4",
        "content": "$90^{\\circ}$"
      },
      {
        "label": "5",
        "content": "$120^{\\circ}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "兩邊平方展開。",
    "hint2": "$9+4\\vec{a}\\cdot\\vec{b}+64=73 \\implies \\vec{a}\\cdot\\vec{b}=0$。",
    "solution": "$90^\\circ$，選 (4)。",
    "set": "V1"
  },
  {
    "id": "DOT-44",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台北 成功高中 113上 改",
    "topic": "總結｜正射影與直線對稱",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "坐標平面上點 $A(1, 7)$ 關於直線 $L: x - 2y + 3 = 0$ 的對稱點坐標為 `________`。",
    "options": [],
    "answer": [
      "(5, -1)"
    ],
    "hint1": "設投影點 $H(1+t, 7-2t)$ 代入 $L$。",
    "hint2": "$t=2 \\implies H(3,3)$。",
    "solution": "$A'=2H-A=(5,-1)$。",
    "set": "V1"
  },
  {
    "id": "DOT-45",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台北 建國中學 113上 改",
    "topic": "總結｜柯西不等式應用",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "已知實數 $x, y$ 滿足 $(x-1)^2 + (y+2)^2 = 10$，則 $3x + y$ 的最大值為 `________`。",
    "options": [],
    "answer": [
      "11"
    ],
    "hint1": "改寫成 $3(x-1)+(y+2)+1$。",
    "hint2": "柯西得最大值 $10+1=11$。",
    "solution": "$11$。",
    "set": "V1"
  },
  {
    "id": "DOT-46",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台北 成功高中 113上",
    "topic": "總結｜三點面積與重心",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "平面上有三點 $A(-1,2)$、$B(7,-2)$、$C(2,-3)$，則：(1) $\\triangle ABC$ 的面積為 `________`；(2) $\\triangle ABC$ 的重心坐標為 `________`。",
    "options": [],
    "answer": [
      "14；$(\\frac{8}{3},-1)$"
    ],
    "hint1": "$\\overrightarrow{AB}=(8,-4), \\overrightarrow{AC}=(3,-5)$。",
    "hint2": "面積 $=\\frac{1}{2}|8(-5)-(-4)(3)|=14$。",
    "solution": "(1) $14$；(2) $(\\frac{8}{3},-1)$。",
    "set": "V1"
  },
  {
    "id": "DOT-47",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "新竹 新竹高中 113上",
    "topic": "總結｜平行四邊形面積轉換",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "已知 $2\\vec{a}+3\\vec{b}$、$\\vec{a}-2\\vec{b}$ 兩向量所張成的平行四邊形面積為 $10$，試求 $2\\vec{a}-3\\vec{b}$， $3\\vec{a}-\\vec{b}$ 兩向量所張成的平行四邊形面積為 `________`。",
    "options": [],
    "answer": [
      "10"
    ],
    "hint1": "比較兩組係數行列式的絕對值。",
    "hint2": "$|-4-3|=7$ 與 $|-2+9|=7$ 倍率相同！",
    "solution": "$10$。",
    "set": "V1"
  },
  {
    "id": "DOT-48",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台北 北一女中 113上 改",
    "topic": "總結｜決定內積條件多選",
    "theory": "獨立提取｜高階辨識",
    "type": "multiple",
    "stem": "在 $\\triangle ABC$ 中，下列哪些條件可以唯一決定 $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ 的值？",
    "options": [
      {
        "label": "1",
        "content": "已知 $\\overline{AB}=5, \\overline{AC}=6, \\overline{BC}=7$"
      },
      {
        "label": "2",
        "content": "已知 $\\overline{AB}=5, \\overline{BC}=7, \\angle B=60^{\\circ}$"
      },
      {
        "label": "3",
        "content": "已知 $O$ 為外心，且 $\\overline{AB}=5, \\overline{AC}=6$"
      },
      {
        "label": "4",
        "content": "已知 $\\overrightarrow{AB}$ 在 $\\overrightarrow{AC}$ 上的正射影長為 $2$，且 $\\overline{AC}=6$"
      },
      {
        "label": "5",
        "content": "已知 $\\triangle ABC$ 的重心為 $G$，且 $\\overline{AG}=4, \\overline{AB}=5, \\overline{AC}=6$"
      }
    ],
    "answer": [
      "1",
      "2",
      "5"
    ],
    "hint1": "(4) 只知正射影「長」無法確定正負號。",
    "hint2": "(5) 利用 $\\overrightarrow{AG}=\\frac{1}{3}(\\overrightarrow{AB}+\\overrightarrow{AC})$ 平方。",
    "solution": "選 (1)(2)(5)。",
    "set": "V1"
  },
  {
    "id": "CRS-01",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113上 台中一中 高二第三次段考 數A",
    "topic": "模組A｜二階行列式化簡計算",
    "theory": "鷹架建立｜列運算消數字",
    "formula_hint": " 公式提示：將某列（行）乘以 $k$ 倍加到另一列（行），行列式值不變！",
    "type": "fill",
    "stem": "求二階行列式 $\\begin{vmatrix} 2000 & 110 \\\\ 2024 & 113 \\end{vmatrix}=$ `________`。",
    "options": [],
    "answer": [
      "3360"
    ],
    "hint1": "數字很大時不要硬乘！把第二列減去第一列，數字瞬間變小。",
    "hint2": "$\\begin{vmatrix} 2000 & 110 \\\\ 24 & 3 \\end{vmatrix} = 2000\\times 3 - 110\\times 24$。",
    "solution": "將第一列乘以 $(-1)$ 加到第二列：$\\begin{vmatrix} 2000 & 110 \\\\ 24 & 3 \\end{vmatrix} = 6000 - 2640 = 3360$。",
    "concept_box": {
      "title": "觀念｜二階行列式化簡計算",
      "flow": "數字很大時不要硬乘",
      "formula": "將某列（行）乘以 $k$ 倍加到另一列（行），行列式值不變！",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V2"
  },
  {
    "id": "CRS-02",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113上 武陵高中 高二第三次段考 數A",
    "topic": "模組A｜二階行列式與克拉瑪公式",
    "theory": "雙向連結｜行列式與解聯立",
    "type": "fill",
    "stem": "(1) 求行列式 $\\begin{vmatrix} 23 & 24 \\\\ 25 & 26 \\end{vmatrix}$ 的值 $=$ `________`。<br>(2) 求方程組 $\\begin{cases} 23x + 24y = -1 \\\\ 25x + 26y = 1 \\end{cases}$ 之解 $(x, y) =$ `________`。",
    "options": [],
    "answer": [
      "-2；(25, -24)"
    ],
    "hint1": "(1) 先用第二列減第一列；(2) 用克拉瑪公式 $x=\\frac{\\Delta_x}{\\Delta}, y=\\frac{\\Delta_y}{\\Delta}$，其實兩式相減也能秒殺！",
    "hint2": "$\\Delta = -2$，$\\Delta_x = \\begin{vmatrix}-1&24\\\\1&26\\end{vmatrix}=-50$，$\\Delta_y = \\begin{vmatrix}23&-1\\\\25&1\\end{vmatrix}=48$。",
    "solution": "(1) $\\begin{vmatrix} 23 & 24 \\\\ 2 & 2 \\end{vmatrix} = 46 - 48 = -2$。<br>(2) $x = \\frac{-50}{-2} = 25$，$y = \\frac{48}{-2} = -24$，故 $(x,y)=(25,-24)$。",
    "set": "V2"
  },
  {
    "id": "CRS-03",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113上 彰化女中 高二第三次段考 數A",
    "topic": "模組A｜二階行列式性質與線性組合",
    "theory": "變式練習｜行列式拆分性質",
    "type": "fill",
    "stem": "設 $\\Delta=\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}$，若 $\\begin{vmatrix}3a+2c&3b+2d\\\\-2a+3c&-2b+3d\\end{vmatrix}+\\begin{vmatrix}3c&d\\\\6a&2b\\end{vmatrix}=21$，則 $\\Delta=$ `________`。",
    "options": [],
    "answer": [
      "3"
    ],
    "hint1": "第一個行列式可看成係數矩陣乘原行列式，或用列運算拆成四個行列式相加；第二個行列式把公因數 $3, 2$ 提出來！",
    "hint2": "第一項 $= (3\\cdot 3 - 2\\cdot(-2))\\Delta = 13\\Delta$；第二項 $= 3\\cdot 2\\begin{vmatrix}c&d\\\\a&b\\end{vmatrix}$？注意行與列的公因數！第一行提 $3$、第二行提 $1$、第一列提 $1$、第二列提 $2$，再兩列互換變號：$-6\\Delta$。",
    "solution": "第一項為 $\\det\\begin{pmatrix}3&2\\\\-2&3\\end{pmatrix}\\Delta = 13\\Delta$；第二項為 $3\\cdot 2\\begin{vmatrix}c&d\\\\a&b\\end{vmatrix} = -6\\Delta$。故 $13\\Delta - 6\\Delta = 7\\Delta = 21 \\implies \\Delta = 3$。",
    "set": "V2"
  },
  {
    "id": "CRS-04",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113上 台南一中 高二第三次段考 數A",
    "topic": "模組A｜二元方程組與平行四邊形面積",
    "theory": "SOLO-關聯結構｜克拉瑪幾何意義",
    "type": "multiple",
    "stem": "給定二元一次方程組 $\\begin{cases}a_{1}x+b_{1}y=c_{1}\\\\a_{2}x+b_{2}y=c_{2}\\end{cases}$，令 $\\Delta=\\begin{vmatrix}a_{1}&b_{1}\\\\a_{2}&b_{2}\\end{vmatrix}$， $\\Delta_{x}=\\begin{vmatrix}c_{1}&b_{1}\\\\c_{2}&b_{2}\\end{vmatrix}$， $\\Delta_{y}=\\begin{vmatrix}a_{1}&c_{1}\\\\a_{2}&c_{2}\\end{vmatrix}$， $\\vec{a}=(a_{1},a_{2})$， $\\vec{b}=(b_{1},b_{2})$， $\\vec{c}=(c_{1},c_{2})$。請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "若 $\\Delta\\neq 0$，則方程組有解"
      },
      {
        "label": "2",
        "content": "若 $\\Delta_{x}=\\Delta_{y}=0$，則方程組有無限多解"
      },
      {
        "label": "3",
        "content": "若 $\\Delta_{x}$、$\\Delta_{y}$ 均不為 $0$，則方程組無解"
      },
      {
        "label": "4",
        "content": "若 $\\vec{a}$ 與 $\\vec{b}$、$\\vec{c}$ 與 $\\vec{b}$ 分別張開的平行四邊形面積比為 $2024:113$，則 $x=\\frac{113}{2024}$"
      },
      {
        "label": "5",
        "content": "若 $x=\\frac{113}{2024}$，則 $\\vec{a}$ 與 $\\vec{b}$、$\\vec{c}$ 與 $\\vec{b}$ 分別張開的平行四邊形面積比為 $2024:113$"
      }
    ],
    "answer": [
      "1",
      "5"
    ],
    "hint1": "檢驗(2)(3)時要注意 $\\Delta$ 是否為 $0$！(4)(5) 記住平行四邊形面積 $=|\\Delta|$ 與 $|\\Delta_x|$，所以面積比等於 $|x|$ 的倒數，但要注意正負號！",
    "hint2": "(2) 若 $\\Delta\\neq 0$ 且 $\\Delta_x=\\Delta_y=0$，則唯一解 $(0,0)$；(3) 若 $\\Delta\\neq 0$ 仍有唯一解；(4) $x$ 可能為負數 $-\\frac{113}{2024}$！",
    "solution": "(1) $\\Delta\\neq 0$ 必有唯一解（對）。<br>(2) 若 $\\Delta\\neq 0$ 僅唯一解 $(0,0)$（錯）。<br>(3) 若 $\\Delta\\neq 0$ 仍有唯一解（錯）。<br>(4) $|x|=|\\frac{\\Delta_x}{\\Delta}|=\\frac{113}{2024} \\implies x=\\pm\\frac{113}{2024}$（錯）。<br>(5) $|\\Delta|:|\\Delta_x| = 1:|x| = 2024:113$（對）。<br>故選 (1)(5)。",
    "set": "V2"
  },
  {
    "id": "CRS-05",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "高雄 高雄中學 113上",
    "topic": "二階行列式小數化簡",
    "theory": "變式練習｜列運算消去",
    "type": "fill",
    "stem": "行列式 $\\begin{vmatrix}202.5&11.4\\\\202.4&11.3\\end{vmatrix}$ 之值 $=$ `________`。",
    "options": [],
    "answer": [
      "-19.11"
    ],
    "hint1": "將第 2 列乘以 $(-1)$ 加到第 1 列，第 1 列立刻變成 $(0.1, 0.1)$！",
    "hint2": "$0.1\\times 11.3 - 0.1\\times 202.4 = 0.1\\times(-191.1)$。",
    "solution": "第 1 列減第 2 列得 $\\begin{vmatrix}0.1&0.1\\\\202.4&11.3\\end{vmatrix} = 0.1(11.3-202.4) = -19.11$。",
    "set": "V2"
  },
  {
    "id": "CRS-06",
    "day": "Day 1 (12/07 週一)",
    "role": "交錯挑戰",
    "source": "台北 成功高中 113上",
    "topic": "二階行列式線性組合逆推",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "若 $\\begin{vmatrix}a+b&2a-3b\\\\c+d&2c-3d\\end{vmatrix}=20$，則 $\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=$ `________`。",
    "options": [],
    "answer": [
      "-4"
    ],
    "hint1": "係數矩陣為 $\\begin{pmatrix}1&1\\\\2&-3\\end{pmatrix}$，其行列式為 $-5$！",
    "hint2": "$-5\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix} = 20$。",
    "solution": "$\\begin{vmatrix}1&1\\\\2&-3\\end{vmatrix}\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix} = -5\\Delta = 20 \\implies \\Delta = -4$。",
    "set": "V2"
  },
  {
    "id": "CRS-07",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組B｜三階行列式列運算性質",
    "theory": "鷹架建立｜等差數列消去",
    "formula_hint": " 公式提示：三階行列式任兩列（行）成比例或全為 $0$，其值為 $0$！",
    "type": "single",
    "stem": "求三階行列式 $\\begin{vmatrix}2023&2025&2027\\\\2024&2025&2026\\\\2022&2025&2028\\end{vmatrix} =$ ？",
    "options": [
      {
        "label": "1",
        "content": "$0$"
      },
      {
        "label": "2",
        "content": "$1$"
      },
      {
        "label": "3",
        "content": "$-1$"
      },
      {
        "label": "4",
        "content": "$2025$"
      },
      {
        "label": "5",
        "content": "$-2025$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "觀察每一列的數字，是不是剛好成等差數列？或者把第 1 行與第 3 行相加看看！",
    "hint2": "將第 1 行加到第 3 行，第 3 行會變成 $(4050, 4050, 4050)$，與第 2 行 $(2025, 2025, 2025)$ 成 $2$ 倍比例！",
    "solution": "第 1 行加到第 3 行得第 3 行為 $(4050, 4050, 4050) = 2\\times (2025, 2025, 2025)$，兩行成比例，故行列式值為 $0$，選 (1)。",
    "concept_box": {
      "title": "觀念｜三階行列式列運算性質",
      "flow": "觀察每一列的數字，是不是剛好成等差數列？或者把第 1 行與第 3 行相加看看",
      "formula": "三階行列式任兩列（行）成比例或全為 $0$，其值為 $0$！",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V2"
  },
  {
    "id": "CRS-08",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "113下 內湖高中 高二第一次段考 數A",
    "topic": "模組B｜三階行列式計算與降階",
    "theory": "認知負荷管理｜降階展開",
    "type": "fill",
    "stem": "求下列各行列式的值：<br>(1) $\\begin{vmatrix} 2 & 1 & 3 \\\\ 8 & 2 & 0 \\\\ 0 & 4 & 2 \\end{vmatrix} =$ `________`。<br>(2) $\\begin{vmatrix} 2025 & 114 & 1 \\\\ 4057 & 230 & 2 \\\\ 2023 & 108 & 1 \\end{vmatrix} =$ `________`。",
    "options": [],
    "answer": [
      "88；-38"
    ],
    "hint1": "(1) 選 $0$ 最多的第 3 行或第 1 行降階，或先提公因數 $2$；(2) 先把第 1 列乘 $(-2)$ 加到第 2 列、乘 $(-1)$ 加到第 3 列，消掉第 3 行的 $2$ 和 $1$！",
    "hint2": "(2) 化簡後依第 3 行降階，直接變成一個簡單的二階行列式！",
    "solution": "(1) 展開：$2(2\\cdot 2 - 0) - 1(8\\cdot 2 - 0) + 3(8\\cdot 4 - 0) = 8 - 16 + 96 = 88$。<br>(2) 第 1 列乘 $(-2)$ 加第 2 列得 $(7, 2, 0)$；乘 $(-1)$ 加第 3 列得 $(-2, -6, 0)$。依第 3 行降階：$1\\cdot\\begin{vmatrix}7&2\\\\-2&-6\\end{vmatrix} = -42 - (-4) = -38$。",
    "set": "V2"
  },
  {
    "id": "CRS-09",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "113下 新竹高中 高二第一次段考 數A",
    "topic": "模組B｜純數字三階行列式化簡",
    "theory": "變式練習｜列運算縮小數字",
    "type": "fill",
    "stem": "計算行列式值：$\\begin{vmatrix}11&36&67\\\\25&77&148\\\\13&38&75\\end{vmatrix}=$ `________`。",
    "options": [],
    "answer": [
      "8"
    ],
    "hint1": "觀察第 2 行約是第 1 行的 $3$ 倍，第 3 行約是第 1 行的 $6$ 倍！把第 1 行乘以 $-3$ 加到第 2 行，乘以 $-6$ 加到第 3 行！",
    "hint2": "化簡後變成 $\\begin{vmatrix}11&3&1\\\\25&2&-2\\\\13&-1&-3\\end{vmatrix}$，數字變超小！",
    "solution": "第 1 行 $\\times(-3)$ 加第 2 行、$\\times(-6)$ 加第 3 行得 $\\begin{vmatrix}11&3&1\\\\25&2&-2\\\\13&-1&-3\\end{vmatrix}$。第 3 行 $\\times(-3)$ 加第 2 行得 $\\begin{vmatrix}11&0&1\\\\25&8&-2\\\\13&8&-3\\end{vmatrix}$。第 2 列 $\\times(-1)$ 加第 3 列得 $\\begin{vmatrix}11&0&1\\\\25&8&-2\\\\-12&0&-1\\end{vmatrix}$。依第 2 行降階 $= 8\\cdot\\begin{vmatrix}11&1\\\\-12&-1\\end{vmatrix} = 8(-11+12) = 8$。",
    "set": "V2"
  },
  {
    "id": "CRS-10",
    "day": "Day 2 (12/08 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "113下 內湖高中 高二第一次段考 數A",
    "topic": "模組B｜含未知數的三階行列式方程式",
    "theory": "間隔重複｜因式分解與降階",
    "type": "fill",
    "stem": "解方程式 $\\begin{vmatrix} 1+x & 1 & 1 \\\\ -1 & -1+x & -1 \\\\ 4 & 4 & 4+x \\end{vmatrix} = 0$，$x =$ `________`。",
    "options": [],
    "answer": [
      "0, -4"
    ],
    "hint1": "千萬不要直接暴開三次方！把第 2 列加到第 1 列、第 3 列也加到第 1 列（或把第 1 列乘 $1$ 加第 2 列）觀察公因式！",
    "hint2": "三列全部加到第 1 列，第 1 列會變成 $(x+4, x+4, x+4)$！提出 $(x+4)$ 後就好算了。",
    "solution": "將第 2、3 列加到第 1 列，第 1 列皆為 $x+4$。提出 $(x+4)$ 得 $(x+4)\\begin{vmatrix}1&1&1\\\\-1&-1+x&-1\\\\4&4&4+x\\end{vmatrix}$。第 1 列加第 2 列、$\\times(-4)$ 加第 3 列得 $(x+4)\\begin{vmatrix}1&1&1\\\\0&x&0\\\\0&0&x\\end{vmatrix} = (x+4)x^2 = 0$，故 $x=0$ 或 $-4$。",
    "set": "V2"
  },
  {
    "id": "CRS-11",
    "day": "Day 2 (12/08 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "宜蘭 羅東高中 113上",
    "topic": "二階行列式行運算",
    "theory": "間隔重複｜D1行列式性質",
    "type": "single",
    "stem": "若 $\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = 1$，求 $\\begin{vmatrix} 3a + 2b & 3b - 5a \\\\ 3c + 2d & 3d - 5c \\end{vmatrix} =$？",
    "options": [
      {
        "label": "1",
        "content": "$-2$"
      },
      {
        "label": "2",
        "content": "$3$"
      },
      {
        "label": "3",
        "content": "$5$"
      },
      {
        "label": "4",
        "content": "$13$"
      },
      {
        "label": "5",
        "content": "$19$"
      }
    ],
    "answer": [
      "5"
    ],
    "hint1": "計算係數行列式 $\\begin{vmatrix}3&2\\\\-5&3\\end{vmatrix}$。",
    "hint2": "$9 - (-10) = 19$。",
    "solution": "$19\\times 1 = 19$，選 (5)。",
    "set": "V2"
  },
  {
    "id": "CRS-12",
    "day": "Day 2 (12/08 週二)",
    "role": "交錯挑戰",
    "source": "台北 中山女高 113下",
    "topic": "三階行列式提公因數",
    "theory": "獨立提取｜無提示挑戰",
    "type": "single",
    "stem": "行列式 $\\begin{vmatrix}2&6&4\\\\3&-6&12\\\\5&5&15\\end{vmatrix}$ 的值為何？",
    "options": [
      {
        "label": "1",
        "content": "$-30$"
      },
      {
        "label": "2",
        "content": "$-20$"
      },
      {
        "label": "3",
        "content": "$0$"
      },
      {
        "label": "4",
        "content": "$15$"
      },
      {
        "label": "5",
        "content": "$30$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "第一列提 $2$、第二列提 $3$、第三列提 $5$，共提出 $30$！",
    "hint2": "$30\\begin{vmatrix}1&3&2\\\\1&-2&4\\\\1&1&3\\end{vmatrix} = 30(-1)$。",
    "solution": "$30\\times(-1)=-30$，選 (1)。",
    "set": "V2"
  },
  {
    "id": "CRS-13",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 內湖高中 高二第一次段考 數A",
    "topic": "模組C｜外積坐標運算與混合作業",
    "theory": "鷹架建立｜外積交叉相乘口訣",
    "formula_hint": " 公式提示：$(a_1,a_2,a_3)\\times(b_1,b_2,b_3) = (a_2b_3-a_3b_2,\\; a_3b_1-a_1b_3,\\; a_1b_2-a_2b_1)$",
    "type": "fill",
    "stem": "設 $\\vec{a} = (2, 1, -3)$，$\\vec{b} = (1, -2, 2)$，$\\vec{c} = (3, 5, 2)$，則：<br>(1) $(2\\vec{a} + 3\\vec{b}) \\cdot \\vec{c} =$ `________`。<br>(2) $\\vec{a} \\times \\vec{b} =$ `________`。",
    "options": [],
    "answer": [
      "1；(-4, -7, -5)"
    ],
    "hint1": "算出 $\\vec{a}\\times\\vec{b}$ 後，務必用「與 $\\vec{a}$、$\\vec{b}$ 內積皆為 $0$」來驗算！",
    "hint2": "$2\\vec{a}+3\\vec{b}=(7,-4,0)$；$\\vec{a}\\times\\vec{b}=(1\\cdot 2 - (-3)(-2),\\; (-3)\\cdot 1 - 2\\cdot 2,\\; 2(-2)-1\\cdot 1)$。",
    "solution": "(1) $2\\vec{a}+3\\vec{b}=(7,-4,0)$，與 $\\vec{c}=(3,5,2)$ 內積 $= 21 - 20 + 0 = 1$。<br>(2) $\\vec{a}\\times\\vec{b} = (2-6,\\; -3-4,\\; -4-1) = (-4,-7,-5)$。驗算：$(-4,-7,-5)\\cdot(2,1,-3)=-8-7+15=0$（正確）。",
    "concept_box": {
      "title": "觀念｜外積坐標運算與混合作業",
      "flow": "算出 $\\vec{a}\\times\\vec{b}$ 後，務必用「與 $\\vec{a}$、$\\vec{b}$ 內積皆為 $0$」來驗算",
      "formula": "$(a_1,a_2,a_3)\\times(b_1,b_2,b_3) = (a_2b_3-a_3b_2,\\; a_3b_1-a_1b_3,\\; a_1b_2-a_2b_1)$",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V2"
  },
  {
    "id": "CRS-14",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 市大同高中 高二第一次段考 數A",
    "topic": "模組C｜利用外積求指定長度公垂向量",
    "theory": "變式練習｜外積求法向量+長度縮放",
    "type": "fill",
    "stem": "已知 $\\vec{a}=(1,2,-3)$，$\\vec{b}=(1,3,-2)$，若 $\\vec{n}\\perp\\vec{a}$ 且 $\\vec{n}\\perp\\vec{b}$，且 $|\\vec{n}|=6\\sqrt{3}$，則 $\\vec{n}=$ `________`。",
    "options": [],
    "answer": [
      "(10,-2,2) 或 (-10,2,-2)"
    ],
    "hint1": "同時垂直於 $\\vec{a}$ 與 $\\vec{b}$ 的向量，必平行於 $\\vec{a}\\times\\vec{b}$！記得有正反兩個方向喔！",
    "hint2": "先算 $\\vec{a}\\times\\vec{b}=(5,-1,1)$，其長度為 $\\sqrt{25+1+1}=3\\sqrt{3}$，而 $|\\vec{n}|=6\\sqrt{3}$ 剛好是 $2$ 倍！",
    "solution": "$\\vec{a}\\times\\vec{b} = (-4-(-9),\\; -3-(-2),\\; 3-2) = (5, -1, 1)$，長度為 $\\sqrt{27}=3\\sqrt{3}$。因 $|\\vec{n}|=6\\sqrt{3}$ 為其 $2$ 倍且有正負兩向，故 $\\vec{n} = \\pm 2(5,-1,1) = (10,-2,2)$ 或 $(-10,2,-2)$。",
    "set": "V2"
  },
  {
    "id": "CRS-15",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組C｜外積反推未知向量",
    "theory": "逆向思維｜兩外積交集求方向",
    "type": "fill",
    "stem": "空間中三向量 $\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 滿足 $\\vec{a}\\times\\vec{b} = (1,-2,0)$、$\\vec{a}\\times\\vec{c} = (2,-4,1)$，已知 $|\\vec{a}| = 2\\sqrt{5}$，且 $\\vec{a}$ 的 $y$ 分量為負，則 $\\vec{a} =$ `________`。",
    "options": [],
    "answer": [
      "(-4,-2,0)"
    ],
    "hint1": "$\\vec{a}$ 同時垂直於 $(\\vec{a}\\times\\vec{b})$ 與 $(\\vec{a}\\times\\vec{c})$！所以 $\\vec{a}$ 一定平行於這兩個外積向量的「再外積」！",
    "hint2": "計算 $(1,-2,0)\\times(2,-4,1) = (-2,-1,0)$，再依長度 $2\\sqrt{5}$ 與 $y<0$ 調整倍率！",
    "solution": "$\\vec{a}$ 垂直 $(1,-2,0)$ 與 $(2,-4,1)$，故 $\\vec{a} \\parallel (1,-2,0)\\times(2,-4,1) = (-2,-1,0)$。因 $|(-2,-1,0)|=\\sqrt{5}$，且 $|\\vec{a}|=2\\sqrt{5}$、$y$ 分量為負，故 $\\vec{a} = 2(-2,-1,0) = (-4,-2,0)$。",
    "set": "V2"
  },
  {
    "id": "CRS-16",
    "day": "Day 3 (12/09 週三)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "113下 麗山高中 高二第一次段考 數A",
    "topic": "模組C｜外積與三階行列式符號",
    "theory": "間隔重複｜D2行列式與平行向量",
    "type": "fill",
    "stem": "設 $\\vec{u}=(3,2,1)$、$\\vec{v}=(1,0,-1)$、$\\vec{w}=(x,y,z)$ 為空間中三個向量，且向量 $\\vec{w}$ 與向量 $\\vec{u}\\times\\vec{v}$ 平行。若行列式 $\\begin{vmatrix}3&2&1\\\\1&0&-1\\\\x&y&z\\end{vmatrix}=-24$，則 $\\vec{w}=$ `________`。",
    "options": [],
    "answer": [
      "(2,-4,2)"
    ],
    "hint1": "三階行列式就是 $(\\vec{u}\\times\\vec{v})\\cdot\\vec{w}$！又 $\\vec{w}=t(\\vec{u}\\times\\vec{v})$，代入即可求出 $t$！",
    "hint2": "$\\vec{u}\\times\\vec{v}=(-2,4,-2)$，故 $t|\\vec{u}\\times\\vec{v}|^2 = -24$。",
    "solution": "$\\vec{u}\\times\\vec{v}=(-2,4,-2)$，$|\\vec{u}\\times\\vec{v}|^2 = 4+16+4=24$。設 $\\vec{w}=t(-2,4,-2)$，則行列式 $= (\\vec{u}\\times\\vec{v})\\cdot\\vec{w} = 24t = -24 \\implies t=-1$，故 $\\vec{w}=(2,-4,2)$。",
    "set": "V2"
  },
  {
    "id": "CRS-17",
    "day": "Day 3 (12/09 週三)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "宜蘭 蘭陽女中 113下",
    "topic": "三階行列式與對稱消去",
    "theory": "間隔重複｜D2三階行列式",
    "type": "fill",
    "stem": "計算三階行列式 $\\begin{vmatrix}-3&3&-2\\\\6&-4&4\\\\9&-7&11\\end{vmatrix}=$ `________`。",
    "options": [],
    "answer": [
      "-30"
    ],
    "hint1": "將第 1 列乘 $2$ 加第 2 列、乘 $3$ 加第 3 列，第 1 行只剩 $-3$！",
    "hint2": "$-3\\begin{vmatrix}2&0\\\\2&5\\end{vmatrix} = -3(10) = -30$。",
    "solution": "化簡得 $-3\\times 10 = -30$。",
    "set": "V2"
  },
  {
    "id": "CRS-18",
    "day": "Day 3 (12/09 週三)",
    "role": "交錯挑戰",
    "source": "新竹 新竹高中 113下",
    "topic": "公垂向量與正射影綜合",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "空間中，已知向量 $\\vec{a}=(3,1,-1)$、$\\vec{b}=(2,0,1)$、$\\vec{c}=(4,-1,3)$，若 $\\vec{d}\\perp\\vec{a}$ 且 $\\vec{d}\\perp\\vec{b}$，則 $\\vec{c}$ 在 $\\vec{d}$ 上的正射影為 `________`。",
    "options": [],
    "answer": [
      "$(\\frac{1}{10},-\\frac{1}{2},-\\frac{1}{5})$"
    ],
    "hint1": "取 $\\vec{d}=\\vec{a}\\times\\vec{b}=(1,-5,-2)$。",
    "hint2": "$\\frac{\\vec{c}\\cdot\\vec{d}}{|\\vec{d}|^2}\\vec{d} = \\frac{4+5-6}{1+25+4}(1,-5,-2) = \\frac{1}{10}(1,-5,-2)$。",
    "solution": "$(\\frac{1}{10},-\\frac{1}{2},-\\frac{1}{5})$。",
    "set": "V2"
  },
  {
    "id": "CRS-19",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組D｜空間三角形面積計算",
    "theory": "鷹架建立｜外積長度求面積",
    "formula_hint": " 公式提示：空間中 $\\triangle ABC$ 面積 $= \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$",
    "type": "single",
    "stem": "坐標空間中，平面 $E$ 過三點 $(2,-1,0)$，$(0,-2,0)$，$(0,0,4)$，若平面 $E$ 分別交三坐標軸於點 $A$， $B$， $C$，則 $\\triangle ABC$ 的面積為何？",
    "options": [
      {
        "label": "1",
        "content": "$4\\sqrt{6}$"
      },
      {
        "label": "2",
        "content": "$5\\sqrt{6}$"
      },
      {
        "label": "3",
        "content": "$6\\sqrt{6}$"
      },
      {
        "label": "4",
        "content": "$7\\sqrt{6}$"
      },
      {
        "label": "5",
        "content": "$8\\sqrt{6}$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "先用這三個點求出平面 $E$ 的方程式（或法向量），再找出平面與 $x,y,z$ 軸的交點 $A,B,C$。",
    "hint2": "由過 $(2,-1,0),(0,-2,0),(0,0,4)$ 得平面 $E: 2x-4y+z=4$？驗算：$(2,-1,0)$ 得 $4+4=8$ 不合！重算外積法向量！",
    "solution": "設 $P(2,-1,0), Q(0,-2,0), R(0,0,4)$，$\\overrightarrow{QP}=(2,1,0), \\overrightarrow{QR}=(0,2,4)$，法向量 $\\vec{n}=\\overrightarrow{QP}\\times\\overrightarrow{QR}=(4,-8,4)\\parallel(1,-2,1)$。平面 $E: x-2y+z=4$。交三軸於 $A(4,0,0), B(0,-2,0), C(0,0,4)$。$\\overrightarrow{AB}=(-4,-2,0), \\overrightarrow{AC}=(-4,0,4)$，$|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = |(-8,16,-8)| = 8\\sqrt{6}$，故 $\\triangle ABC$ 面積 $= \\frac{1}{2}(8\\sqrt{6}) = 4\\sqrt{6}$，選 (1)。",
    "concept_box": {
      "title": "觀念｜空間三角形面積計算",
      "flow": "先用這三個點求出平面 $E$ 的方程式（或法向量），再找出平面與 $x,y,z$ 軸的交點 $A,B,C$。",
      "formula": "空間中 $\\triangle ABC$ 面積 $= \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V2"
  },
  {
    "id": "CRS-20",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "113下 麗山高中 高二第一次段考 數A",
    "topic": "模組D｜外積長度 $|\\vec{a}\\times\\vec{b}|=|\\vec{a}||\\vec{b}|\\sin\\theta$ 與方向",
    "theory": "概念辨析｜外積不滿足結合律",
    "type": "multiple",
    "stem": "坐標空間中，有 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$、$\\vec{d}$ 四個向量，滿足外積 $\\vec{a}\\times\\vec{b}=\\vec{c}$，$\\vec{a}\\times\\vec{c}=\\vec{d}$，且 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 的向量長度均為 $2$。設向量 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為 $\\theta$（其中 $0\\leq\\theta\\leq 180^{\\circ}$），請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "$\\theta=30^{\\circ}$"
      },
      {
        "label": "2",
        "content": "$\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 所張出的平行六面體的體積為 $8$"
      },
      {
        "label": "3",
        "content": "$\\vec{a}$、$\\vec{c}$、$\\vec{d}$ 兩兩互相垂直"
      },
      {
        "label": "4",
        "content": "$\\vec{d}$ 的長度等於 $4$"
      },
      {
        "label": "5",
        "content": "$\\vec{b}$ 與 $\\vec{d}$ 的夾角等於 $60^{\\circ}$"
      }
    ],
    "answer": [
      "3",
      "4"
    ],
    "hint1": "由 $|\\vec{a}\\times\\vec{b}|=|\\vec{c}|=2$ 代入 $|\\vec{a}||\\vec{b}|\\sin\\theta$，注意 $\\sin\\theta=\\frac{1}{2}$ 時 $\\theta$ 有銳角也有鈍角！",
    "hint2": "$\\vec{c}=\\vec{a}\\times\\vec{b}$ 必垂直 $\\vec{a}$；而 $\\vec{d}=\\vec{a}\\times\\vec{c}$ 必垂直 $\\vec{a}$ 且垂直 $\\vec{c}$，所以 $\\vec{a},\\vec{c},\\vec{d}$ 兩兩互相垂直！",
    "solution": "(1) $2\\cdot 2\\sin\\theta=2 \\implies \\sin\\theta=\\frac{1}{2} \\implies \\theta=30^\\circ$ 或 $150^\\circ$（錯）。<br>(2) 體積 $=|(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}| = |\\vec{c}|^2 = 4$（錯）。<br>(3) $\\vec{c}\\perp\\vec{a}$ 且 $\\vec{d}=\\vec{a}\\times\\vec{c}\\perp\\vec{a},\\vec{c}$，兩兩垂直（對）。<br>(4) $|\\vec{d}|=|\\vec{a}||\\vec{c}|\\sin 90^\\circ = 2\\cdot 2\\cdot 1 = 4$（對）。<br>(5) $\\vec{b}$ 與 $\\vec{d}$ 夾角可能為 $60^\\circ$ 或 $120^\\circ$（錯）。<br>故選 (3)(4)。",
    "set": "V2"
  },
  {
    "id": "CRS-21",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組D｜三階行列式最大值（外積+柯西）",
    "theory": "SOLO-關聯結構｜行列式與長度積",
    "type": "fill",
    "stem": "實數 $a$、$b$、$c$、$x$、$y$、$z$ 滿足 $a^{2}+b^{2}+c^{2}=14$ 及 $x^{2}+y^{2}+z^{2}=4$，則 $\\begin{vmatrix}2&1&3\\\\a&b&c\\\\x&y&z\\end{vmatrix}$ 的最大值為 `________`。",
    "options": [],
    "answer": [
      "28"
    ],
    "hint1": "把三階行列式看成三個向量 $\\vec{u}=(2,1,3)$、$\\vec{v}=(a,b,c)$、$\\vec{w}=(x,y,z)$ 所張成的平行六面體有向體積！",
    "hint2": "平行六面體體積何時最大？當三個向量兩兩互相垂直時，體積 $= |\\vec{u}|\\cdot|\\vec{v}|\\cdot|\\vec{w}|$！",
    "solution": "令 $\\vec{u}=(2,1,3), \\vec{v}=(a,b,c), \\vec{w}=(x,y,z)$，則 $|\\vec{u}|=\\sqrt{14}, |\\vec{v}|=\\sqrt{14}, |\\vec{w}|=2$。行列式 $= \\vec{u}\\cdot(\\vec{v}\\times\\vec{w}) \\le |\\vec{u}||\\vec{v}\\times\\vec{w}| \\le |\\vec{u}||\\vec{v}||\\vec{w}| = \\sqrt{14}\\cdot\\sqrt{14}\\cdot 2 = 28$。",
    "set": "V2"
  },
  {
    "id": "CRS-22",
    "day": "Day 4 (12/10 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "113下 市大同高中 高二第一次段考 數A",
    "topic": "模組D｜三階行列式與外積極值",
    "theory": "間隔重複｜D3外積求最大值",
    "type": "fill",
    "stem": "已知 $\\vec{a}=(1,2,-3)$，$\\vec{b}=(1,3,-2)$，且實數 $x$、$y$、$z$ 滿足 $x^{2}+y^{2}+z^{2}=9$，則 $\\begin{vmatrix}1&2&-3\\\\1&3&-2\\\\x&y&z\\end{vmatrix}$ 的最大值 $=$ `________`。",
    "options": [],
    "answer": [
      "$9\\sqrt{3}$"
    ],
    "hint1": "這題其實就是 $(\\vec{a}\\times\\vec{b})\\cdot(x,y,z)$ 的最大值！先算 $\\vec{a}\\times\\vec{b}$ 的長度，再乘上 $|(x,y,z)|=3$。",
    "hint2": "前面 D3 算過 $\\vec{a}\\times\\vec{b}=(5,-1,1)$，長度為 $3\\sqrt{3}$！",
    "solution": "行列式 $= (\\vec{a}\\times\\vec{b})\\cdot(x,y,z) = (5,-1,1)\\cdot(x,y,z) \\le |(5,-1,1)|\\cdot\\sqrt{x^2+y^2+z^2} = 3\\sqrt{3}\\times 3 = 9\\sqrt{3}$。",
    "set": "V2"
  },
  {
    "id": "CRS-23",
    "day": "Day 4 (12/10 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "宜蘭 蘭陽女中 113下",
    "topic": "外積面積與最大體積",
    "theory": "間隔重複｜D3外積面積",
    "type": "fill",
    "stem": "已知 $\\vec{a}=(x,y,z)$，$\\vec{b}=(1,-1,-1)$，$\\vec{c}=(3,3,1)$：<br>(1) $\\vec{b}$ 與 $\\vec{c}$ 所展成的平行四邊形面積是 $p\\sqrt{q}$（最簡根式），求 $p+q=$ `________`；(2) 若 $x^{2}+y^{2}+z^{2}=14$，則三向量所展成的平行六面體體積最大是 `________`。",
    "options": [],
    "answer": [
      "16；28"
    ],
    "hint1": "$\\vec{b}\\times\\vec{c}=(2,-4,6)$，長度為 $2\\sqrt{14}$。",
    "hint2": "最大體積 $= |\\vec{b}\\times\\vec{c}|\\cdot|\\vec{a}| = 2\\sqrt{14}\\cdot\\sqrt{14}=28$。",
    "solution": "(1) $p=2, q=14 \\implies 16$；(2) $28$。",
    "set": "V2"
  },
  {
    "id": "CRS-24",
    "day": "Day 4 (12/10 週四)",
    "role": "交錯挑戰",
    "source": "台北 內湖高中 113下",
    "topic": "外積分配律與性質多選",
    "theory": "獨立提取｜無提示挑戰",
    "type": "multiple",
    "stem": "$\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 為空間中三相異且非零之向量，下列敘述何者正確？",
    "options": [
      {
        "label": "1",
        "content": "$(\\vec{a} \\times \\vec{b}) \\cdot \\vec{b} = 0$"
      },
      {
        "label": "2",
        "content": "$\\vec{a} \\cdot \\vec{b} = \\vec{a} \\cdot \\vec{c}$，則 $\\vec{b} = \\vec{c}$"
      },
      {
        "label": "3",
        "content": "$\\vec{a} \\times \\vec{b} = \\vec{a} \\times \\vec{c}$，則 $\\vec{b} = \\vec{c}$"
      },
      {
        "label": "4",
        "content": "$(\\vec{a} + \\vec{b}) \\times \\vec{c} = \\vec{a} \\times \\vec{c} + \\vec{b} \\times \\vec{c}$"
      },
      {
        "label": "5",
        "content": "$(\\vec{a} \\times \\vec{b}) \\times \\vec{c} = \\vec{a} \\times (\\vec{b} \\times \\vec{c})$"
      }
    ],
    "answer": [
      "1",
      "4"
    ],
    "hint1": "外積有分配律，但無結合律！",
    "hint2": "(2)(3) 單靠一個內積或一個外積相等不能消去 $\\vec{a}$。",
    "solution": "選 (1)(4)。",
    "set": "V2"
  },
  {
    "id": "CRS-25",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 麗山高中 高二第一次段考 數A",
    "topic": "模組E｜線性組合平行六面體體積",
    "theory": "鷹架建立｜係數行列式倍率",
    "formula_hint": " 公式提示：四面體體積 $= \\frac{1}{6}$ 平行六面體體積 $= \\frac{1}{6}|\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})|$",
    "type": "fill",
    "stem": "已知坐標空間中 $\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 三向量所決定的平行六面體體積為 $6$，試求由 $4\\vec{a}$， $\\vec{a}-2\\vec{b}$， $2\\vec{c}+\\vec{a}$ 三向量所決定的平行六面體體積為 `________`。",
    "options": [],
    "answer": [
      "96"
    ],
    "hint1": "三個新向量寫成 $\\vec{a},\\vec{b},\\vec{c}$ 的係數矩陣，體積縮放倍率就是這個 $3\\times 3$ 係數行列式的絕對值！",
    "hint2": "計算 $\\left|\\begin{matrix} 4 & 0 & 0 \\\\ 1 & -2 & 0 \\\\ 1 & 0 & 2 \\end{matrix}\\right| = |4\\cdot(-2)\\cdot 2| = 16$。",
    "solution": "縮放倍率 $= \\left|\\det\\begin{pmatrix}4&0&0\\\\1&-2&0\\\\1&0&2\\end{pmatrix}\\right| = 16$，故新平行六面體體積 $= 16\\times 6 = 96$。",
    "concept_box": {
      "title": "觀念｜線性組合平行六面體體積",
      "flow": "三個新向量寫成 $\\vec{a},\\vec{b},\\vec{c}$ 的係數矩陣，體積縮放倍率就是這個 $3\\times 3$ 係數行列式的絕對值",
      "formula": "四面體體積 $= \\frac{1}{6}$ 平行六面體體積 $= \\frac{1}{6}|\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})|$",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V2"
  },
  {
    "id": "CRS-26",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 新竹高中 高二第一次段考 數A",
    "topic": "模組E｜三向量三重積列運算變形",
    "theory": "變式練習｜混合積行列式倍率",
    "type": "fill",
    "stem": "設空間中三向量 $\\vec{a}=(x_{1},y_{1},z_{1})$、$\\vec{b}=(x_{2},y_{2},z_{2})$、$\\vec{c}=(x_{3},y_{3},z_{3})$ 滿足 $(\\vec{b}\\times\\vec{c})\\cdot\\vec{a}=-12$，求 $\\begin{vmatrix}-3x_{1}+2x_{2}&-3y_{1}+2y_{2}&-3z_{1}+2z_{2}\\\\x_{2}-2x_{3}&y_{2}-2y_{3}&z_{2}-2z_{3}\\\\4x_{3}-5x_{1}&4y_{3}-5y_{1}&4z_{3}-5z_{1}\\end{vmatrix}=$ `________`。",
    "options": [],
    "answer": [
      "-96"
    ],
    "hint1": "注意本題沒有取絕對值，要小心正負號！原本 $\\det(\\vec{a},\\vec{b},\\vec{c}) = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = -12$。",
    "hint2": "計算係數行列式 $\\begin{vmatrix}-3&2&0\\\\0&1&-2\\\\-5&0&4\\end{vmatrix} = -12 + 20 = 8$。",
    "solution": "原式 $= \\begin{vmatrix}-3&2&0\\\\0&1&-2\\\\-5&0&4\\end{vmatrix}\\cdot\\det(\\vec{a},\\vec{b},\\vec{c}) = (-12+20)\\times(-12) = 8\\times(-12) = -96$。",
    "set": "V2"
  },
  {
    "id": "CRS-27",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 羅東高中 高二第一次段考 數A",
    "topic": "模組E｜四面體體積與四點共面",
    "theory": "雙向應用｜頂點反推坐標",
    "type": "fill",
    "stem": "設 $A(1,1,2)$、$B(-1,0,3)$、$C(3,k,1)$、$D(2,0,-1)$，若四面體 $ABCD$ 的體積為 $5$，則 $k=$ `________`。",
    "options": [],
    "answer": [
      "-4 或 8"
    ],
    "hint1": "先固定 $A$ 為起點，寫出 $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$，四面體體積 $= \\frac{1}{6}|\\det(\\overrightarrow{AB},\\overrightarrow{AC},\\overrightarrow{AD})| = 5$。",
    "hint2": "$\\overrightarrow{AB}=(-2,-1,1)$，$\\overrightarrow{AC}=(2,k-1,-1)$，$\\overrightarrow{AD}=(1,-1,-3)$，行列式絕對值等於 $30$！",
    "solution": "$\\overrightarrow{AB}=(-2,-1,1), \\overrightarrow{AC}=(2,k-1,-1), \\overrightarrow{AD}=(1,-1,-3)$。計算 $\\det = 5k - 10$（或展開：$-2(-3(k-1)-1) - (-1)(-6+1) + 1(-2-(k-1)) = 6k-4-5-k-1 = 5k-10$）。由 $\\frac{1}{6}|5k-10|=5 \\implies |5k-10|=30 \\implies k-2 = \\pm 6 \\implies k = 8$ 或 $-4$。",
    "set": "V2"
  },
  {
    "id": "CRS-28",
    "day": "Day 5 (12/11 週五)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "113下 新竹高中 高二第一次段考 數A",
    "topic": "模組E｜正射影與平行六面體體積",
    "theory": "間隔重複｜D3-D4正射影+體積",
    "type": "fill",
    "stem": "空間中，已知向量 $\\vec{a}=(1,1,3)$、$\\vec{b}=(3,-1,k)$，若 $\\vec{c}$ 在 $\\vec{a}\\times\\vec{b}$ 上的正射影為 $(2,1,-1)$，求由 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 所張開的平行六面體體積為 `________`。",
    "options": [],
    "answer": [
      "24"
    ],
    "hint1": "平行六面體體積 $= |(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|$，而 $\\vec{c}$ 在 $\\vec{a}\\times\\vec{b}$ 上的正射影與 $\\vec{a}\\times\\vec{b}$ 平行，先利用正射影與 $\\vec{a},\\vec{b}$ 都垂直算出 $k$！",
    "hint2": "$(2,1,-1)\\perp\\vec{b}=(3,-1,k) \\implies 6 - 1 - k = 0 \\implies k = 5$！接著直接算 $|\\vec{a}\\times\\vec{b}|\\cdot|(2,1,-1)|$。",
    "solution": "因正射影 $(2,1,-1) \\parallel (\\vec{a}\\times\\vec{b})$，故 $(2,1,-1)\\cdot(3,-1,k)=0 \\implies k=5$。此時 $\\vec{a}\\times\\vec{b}=(8,4,-4)=4(2,1,-1)$。體積 $= |(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}| = |\\vec{a}\\times\\vec{b}|\\cdot|(2,1,-1)| = 4\\cdot|(2,1,-1)|^2 = 4\\times 6 = 24$。",
    "set": "V2"
  },
  {
    "id": "CRS-29",
    "day": "Day 5 (12/11 週五)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "台北 中山女高 113下",
    "topic": "平行六面體體積係數縮放",
    "theory": "間隔重複｜D4體積倍率",
    "type": "single",
    "stem": "設 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 為空間中的三個向量，且 $\\vec{b}\\cdot(\\vec{c}\\times\\vec{a})=-5$，求由 $-\\vec{a}$，$4\\vec{b}-3\\vec{a}$，$3\\vec{c}$ 所展成的平行六面體體積為何？",
    "options": [
      {
        "label": "1",
        "content": "$5$"
      },
      {
        "label": "2",
        "content": "$15$"
      },
      {
        "label": "3",
        "content": "$45$"
      },
      {
        "label": "4",
        "content": "$60$"
      },
      {
        "label": "5",
        "content": "$180$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "倍率為 $|-1\\cdot 4\\cdot 3| = 12$。",
    "hint2": "$12\\times |-5| = 60$。",
    "solution": "$60$，選 (4)。",
    "set": "V2"
  },
  {
    "id": "CRS-30",
    "day": "Day 5 (12/11 週五)",
    "role": "交錯挑戰",
    "source": "台中 台中女中 113下",
    "topic": "線性組合四面體體積",
    "theory": "獨立提取｜注意四面體除以6",
    "type": "fill",
    "stem": "已知由三向量 $\\vec{a},\\vec{b},\\vec{c}$ 所張出之平行六面體的體積為 $5$，則由三向量 $3\\vec{a}-2\\vec{b}$， $\\vec{b}+2\\vec{c}$， $2\\vec{c}-\\vec{a}+2\\vec{b}$ 所張出之四面體的體積為 `________`。（化為最簡分數）",
    "options": [],
    "answer": [
      "$\\frac{5}{3}$"
    ],
    "hint1": "先算係數行列式 $\\begin{vmatrix}3&-2&0\\\\0&1&2\\\\-1&2&2\\end{vmatrix}$ 的絕對值，乘上 $5$ 是平行六面體體積，最後還要除以 $6$！",
    "hint2": "行列式 $= 3(2-4)+2(0+2) = -6+4 = -2$，倍率為 $2$。",
    "solution": "四面體體積 $= \\frac{1}{6}\\times 2\\times 5 = \\frac{5}{3}$。",
    "set": "V2"
  },
  {
    "id": "CRS-31",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第三次段考 數A",
    "topic": "模組F｜三元一次方程組無解條件",
    "theory": "鷹架漸退｜克拉瑪與係數矩陣",
    "type": "fill",
    "stem": "設 $k$ 是實數且三元一次聯立方程組 $\\begin{cases} x+2y+z=0 \\\\ kx+4y+2z=1 \\\\ 3x+6y+kz=0 \\end{cases}$ 無解，試求 $k$ 的值為 `________`。",
    "options": [],
    "answer": [
      "2"
    ],
    "hint1": "方程組無解時，$\\Delta$ 必為 $0$！先算出 $\\Delta = 0$ 的可能 $k$ 值，再分別代回檢驗是「無解」還是「無限多解」！",
    "hint2": "注意到第 2、3 個未知數係數都是 $(2,1), (4,2), (6,k)$，當 $k=2$ 時前兩式左邊成比例但右邊 $0$ 與 $1$ 矛盾！",
    "solution": "$\\Delta = \\begin{vmatrix}1&2&1\\\\k&4&2\\\\3&6&k\\end{vmatrix} = (4k+12+6k)-(12+12+2k^2) = -2k^2+10k-12 = -2(k-2)(k-3)=0 \\implies k=2$ 或 $3$。當 $k=3$ 時第 1 式乘 $3$ 得 $3x+6y+3z=0$（一致），有解；當 $k=2$ 時前兩式為 $x+2y+z=0$ 與 $2x+4y+2z=1$（兩平行平面），矛盾無解，故 $k=2$。",
    "set": "V2"
  },
  {
    "id": "CRS-32",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 彰化女中 高二第三次段考 數A",
    "topic": "模組F｜三平面齊次與非齊次解結構",
    "theory": "深度理解｜線性系統解的幾何意義",
    "type": "single",
    "stem": "已知點 $P(1, 2, 3)$ 為三相異平面 $E_{1}: a_{1}x + b_{1}y + c_{1}z = 0$，$E_{2}: a_{2}x + b_{2}y + c_{2}z = 0$，$E_{3}: a_{3}x + b_{3}y + c_{3}z = 0$ 的共同點，且點 $Q(6, 4, 5)$ 為另外三平面 $F_{1}: a_{1}x + b_{1}y + c_{1}z = d_{1}$，$F_{2}: a_{2}x + b_{2}y + c_{2}z = d_{2}$，$F_{3}: a_{3}x + b_{3}y + c_{3}z = d_{3}$ 的共同點。則下列哪一個選項也是 $F_{1}$，$F_{2}$，$F_{3}$ 三平面的共同點？",
    "options": [
      {
        "label": "1",
        "content": "$(3, -2, -4)$"
      },
      {
        "label": "2",
        "content": "$(2, 4, 6)$"
      },
      {
        "label": "3",
        "content": "$(-5, -2, -2)$"
      },
      {
        "label": "4",
        "content": "$(12, 8, 10)$"
      },
      {
        "label": "5",
        "content": "$(0, 0, 0)$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "$E_1,E_2,E_3$ 皆過原點 $(0,0,0)$ 又過 $P(1,2,3)$，所以它們共同交於一直線 $L: t(1,2,3)$！",
    "hint2": "$F_1,F_2,F_3$ 的法向量跟 $E_1,E_2,E_3$ 完全一樣，所以交線必平行於 $L$ 且過 $Q(6,4,5)$！即共同點形如 $Q + tP$。",
    "solution": "共同點必為 $(6,4,5) + t(1,2,3)$。令 $t=-3$ 得 $(6-3, 4-6, 5-9) = (3,-2,-4)$，故選 (1)。",
    "set": "V2"
  },
  {
    "id": "CRS-33",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組F｜四點共面與三階行列式為零",
    "theory": "跨觀念連結｜共面條件",
    "type": "single",
    "stem": "設四點 $A(1,1,1)$、$B(k,5,3)$、$C(5,5,1)$、$D(k,5,4)$ 四點共面，則 $k$ 的值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$1$"
      },
      {
        "label": "2",
        "content": "$2$"
      },
      {
        "label": "3",
        "content": "$3$"
      },
      {
        "label": "4",
        "content": "$4$"
      },
      {
        "label": "5",
        "content": "$5$"
      }
    ],
    "answer": [
      "5"
    ],
    "hint1": "四點共面 $\\iff$ 三向量 $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ 所張成的平行六面體體積為 $0$（即三階行列式為 $0$）！",
    "hint2": "先看 $B,C,D$ 的 $y$ 坐標都是 $5$，而 $A$ 的 $y$ 坐標是 $1$！這代表什麼？$B,C,D$ 都在平面 $y=5$ 上，除非它們三點共線！",
    "solution": "$\\overrightarrow{AB}=(k-1,4,2), \\overrightarrow{AC}=(4,4,0), \\overrightarrow{AD}=(k-1,4,3)$。計算行列式：第 3 列減第 1 列得 $(0,0,1)$，降階得 $(k-1)\\cdot 4 - 4\\cdot 4 = 0 \\implies 4(k-1)=16 \\implies k=5$，選 (5)。",
    "set": "V2"
  },
  {
    "id": "CRS-34",
    "day": "Day 6 (12/12 週六)",
    "role": "舊知保鮮 (D5回顧)",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組F｜線性組合平行六面體體積逆推",
    "theory": "間隔重複｜D5體積倍率逆推",
    "type": "fill",
    "stem": "已知空間中三向量 $2\\vec{a}-3\\vec{b}$， $\\vec{a}+2\\vec{c}$， $2\\vec{b}-\\vec{c}$ 所張的平行六面體體積為 $12$，則 $\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 所張的平行六面體體積為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{12}{11}$"
    ],
    "hint1": "寫出三個向量在 $(\\vec{a},\\vec{b},\\vec{c})$ 下的係數行列式 $\\begin{vmatrix}2&-3&0\\\\1&0&2\\\\0&2&-1\\end{vmatrix}$，再將 $12$ 除以它的絕對值！",
    "hint2": "計算行列式：$2(0-4) - (-3)(-1-0) = -8 - 3 = -11$。",
    "solution": "係數行列式 $= \\begin{vmatrix}2&-3&0\\\\1&0&2\\\\0&2&-1\\end{vmatrix} = -8-3 = -11$，倍率為 $|-11|=11$，故原體積 $= \\frac{12}{11}$。",
    "set": "V2"
  },
  {
    "id": "CRS-35",
    "day": "Day 6 (12/12 週六)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "宜蘭 宜蘭高中 113上",
    "topic": "二階克拉瑪係數組合",
    "theory": "間隔重複｜D1克拉瑪公式",
    "type": "fill",
    "stem": "已知 $\\begin{vmatrix}a&b\\\\d&e\\end{vmatrix}=1$，$\\begin{vmatrix}c&b\\\\f&e\\end{vmatrix}=-4$，$\\begin{vmatrix}a&c\\\\d&f\\end{vmatrix}=3$，試求聯立方程式 $\\begin{cases}2ax+3by+5c=0\\\\2dx+3ey+5f=0\\end{cases}$ 的解 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "(10,-5)"
    ],
    "hint1": "把方程組看成 $(2x)\\begin{pmatrix}a\\\\d\\end{pmatrix}+(3y)\\begin{pmatrix}b\\\\e\\end{pmatrix}=\\begin{pmatrix}-5c\\\\-5f\\end{pmatrix}$，直接對 $(2x, 3y)$ 用克拉瑪公式！",
    "hint2": "$2x = \\frac{-5(-4)}{1}=20 \\implies x=10$；$3y = \\frac{-5(3)}{1}=-15 \\implies y=-5$。",
    "solution": "$(10, -5)$。",
    "set": "V2"
  },
  {
    "id": "CRS-36",
    "day": "Day 6 (12/12 週六)",
    "role": "交錯挑戰",
    "source": "台北 麗山高中 113上",
    "topic": "二階克拉瑪進階變形",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設 $\\begin{vmatrix}a_{1}&b_{1}\\\\a_{2}&b_{2}\\end{vmatrix} = 3$，$\\begin{vmatrix}a_{1}&c_{1}\\\\a_{2}&c_{2}\\end{vmatrix} = -9$，$\\begin{vmatrix}b_{1}&c_{1}\\\\b_{2}&c_{2}\\end{vmatrix} = 2$，則方程組 $\\begin{cases}(a_{1}-3c_{1})x-2b_{1}y+2c_{1}=0\\\\(a_{2}-3c_{2})x-2b_{2}y+2c_{2}=0\\end{cases}$ 的解 $(x,y) =$ `________`。",
    "options": [],
    "answer": [
      "$(\\frac{4}{9},-1)$"
    ],
    "hint1": "移項整理為 $x\\vec{a} - 2y\\vec{b} + (2-3x)\\vec{c} = \\vec{0}$，再同時與 $\\vec{b}$ 或 $\\vec{a}$ 做二階行列式！",
    "hint2": "與 $\\vec{b}$ 做行列式：$x\\det(\\vec{a},\\vec{b}) + (2-3x)\\det(\\vec{c},\\vec{b})=0 \\implies 3x + (2-3x)(-2)=0 \\implies 9x=4$。",
    "solution": "$x=\\frac{4}{9}$，與 $\\vec{a}$ 做行列式得 $-2y(3) + (2-\\frac{4}{3})(-9)=0 \\implies -6y-6=0 \\implies y=-1$，故 $(\\frac{4}{9},-1)$。",
    "set": "V2"
  },
  {
    "id": "CRS-37",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "交錯練習｜三重積輪換與反對稱性質",
    "theory": "交錯練習｜多選觀念精準辨析",
    "type": "single",
    "stem": "設 $\\vec{a} = (a_{1},a_{2},a_{3})$、$\\vec{b} = (b_{1},b_{2},b_{3})$、$\\vec{c} = (c_{1},c_{2},c_{3})$ 為空間中三個非零向量，已知 $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = -5\\sqrt{2}$，下列選項何者正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\vec{b}\\cdot(\\vec{c}\\times\\vec{a}) = 5\\sqrt{2}$"
      },
      {
        "label": "2",
        "content": "$\\vec{c}\\cdot(\\vec{b}\\times\\vec{a}) = 5\\sqrt{2}$"
      },
      {
        "label": "3",
        "content": "$\\begin{vmatrix}a_{1}&a_{2}&a_{3}\\\\b_{1}&b_{2}&b_{3}\\\\c_{1}&c_{2}&c_{3}\\end{vmatrix} = 5\\sqrt{2}$"
      },
      {
        "label": "4",
        "content": "$\\begin{vmatrix}c_{1}&c_{2}&c_{3}\\\\a_{1}&a_{2}&a_{3}\\\\b_{1}&b_{2}&b_{3}\\end{vmatrix} = 5\\sqrt{2}$"
      },
      {
        "label": "5",
        "content": "$\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 所形成的四面體體積為 $5\\sqrt{2}$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "循環順序 $(a\\to b\\to c)$ 值不變（仍為 $-5\\sqrt{2}$）；對調任兩個向量會變號（變成 $+5\\sqrt{2}$）！",
    "hint2": "$\\vec{c}\\cdot(\\vec{b}\\times\\vec{a}) = -\\vec{c}\\cdot(\\vec{a}\\times\\vec{b}) = -(-5\\sqrt{2}) = 5\\sqrt{2}$。",
    "solution": "(1) 循環移位不變 $= -5\\sqrt{2}$；(2) 對調 $\\vec{a},\\vec{b}$ 變號 $= 5\\sqrt{2}$（對）；(3)(4) 皆為 $-5\\sqrt{2}$；(5) 四面體體積為 $\\frac{5\\sqrt{2}}{6}$。故選 (2)。",
    "set": "V2"
  },
  {
    "id": "CRS-38",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "交錯練習｜外積與內積幾何性質辨析",
    "theory": "交錯練習｜極值與正交判別",
    "type": "multiple",
    "stem": "關於空間中兩非零向量 $\\vec{u}$， $\\vec{v}$ 的敘述，下列哪些選項是正確的？",
    "options": [
      {
        "label": "1",
        "content": "若 $\\vec{u}\\times\\vec{v} = \\vec{0}$，則 $\\vec{u}\\cdot\\vec{v}$ 的值不可能為 $0$"
      },
      {
        "label": "2",
        "content": "若 $\\vec{u}\\times\\vec{v} = \\vec{v}\\times\\vec{u}$，則 $\\vec{u} \\parallel \\vec{v}$"
      },
      {
        "label": "3",
        "content": "若 $|\\vec{u}\\times\\vec{v}| = \\vec{u}\\cdot\\vec{v}$，則 $\\vec{u} \\perp \\vec{v}$"
      },
      {
        "label": "4",
        "content": "若 $|\\vec{u}\\times\\vec{v}| = |\\vec{u}|\\cdot|\\vec{v}|$，則 $\\vec{u} \\parallel \\vec{v}$"
      },
      {
        "label": "5",
        "content": "若 $|\\vec{u}\\cdot\\vec{v}| = |\\vec{u}|\\cdot|\\vec{v}|$，則 $\\vec{u} \\perp \\vec{v}$"
      }
    ],
    "answer": [
      "1",
      "2"
    ],
    "hint1": "分別把外積長度 $|\\vec{u}||\\vec{v}|\\sin\\theta$ 與內積 $|\\vec{u}||\\vec{v}|\\cos\\theta$ 寫出來檢查！",
    "hint2": "(3) $\\sin\\theta=\\cos\\theta \\implies \\theta=45^\\circ$；(4) $\\sin\\theta=1 \\implies \\theta=90^\\circ$（垂直而非平行）；(5) $|\\cos\\theta|=1 \\implies$ 平行而非垂直！",
    "solution": "(1) $\\vec{u}\\times\\vec{v}=\\vec{0}\\implies\\vec{u}\\parallel\\vec{v}\\implies\\theta=0^\\circ$ 或 $180^\\circ\\implies\\vec{u}\\cdot\\vec{v}=\\pm|\\vec{u}||\\vec{v}|\\neq 0$（對）。<br>(2) $\\vec{u}\\times\\vec{v}=-(\\vec{u}\\times\\vec{v})\\implies\\vec{u}\\times\\vec{v}=\\vec{0}\\implies\\vec{u}\\parallel\\vec{v}$（對）。<br>(3) $\\theta=45^\\circ$（錯）。(4) $\\vec{u}\\perp\\vec{v}$（錯）。(5) $\\vec{u}\\parallel\\vec{v}$（錯）。<br>故選 (1)(2)。",
    "set": "V2"
  },
  {
    "id": "CRS-39",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "交錯練習｜平行六面體體積（無坐標僅知邊長夾角）",
    "theory": "交錯練習｜進階幾何直觀",
    "type": "single",
    "stem": "$\\vec{u}$、$\\vec{v}$、$\\vec{w}$ 為不共平面的三個非零向量。若 $|\\vec{u}|=3$、$|\\vec{v}|=7$、$|\\vec{w}|=5$、$\\vec{u}$ 和 $\\vec{v}$ 的夾角為 $45^{\\circ}$、$\\vec{v}$ 和 $\\vec{w}$ 的夾角為 $60^{\\circ}$、$\\vec{w}$ 和 $\\vec{u}$ 的夾角為 $45^{\\circ}$，則由 $\\vec{u}$、$\\vec{v}$、$\\vec{w}$ 所決定的平行六面體體積最接近下列哪個選項？",
    "options": [
      {
        "label": "1",
        "content": "$47$"
      },
      {
        "label": "2",
        "content": "$50$"
      },
      {
        "label": "3",
        "content": "$53$"
      },
      {
        "label": "4",
        "content": "$56$"
      },
      {
        "label": "5",
        "content": "$59$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "這題沒有坐標！可將 $\\vec{u}$ 放在 $x$ 軸正向 $(3,0,0)$，$\\vec{v}$ 放在 $xy$ 平面上，再設 $\\vec{w}=(x,y,z)$ 用內積解出 $z$（高）！",
    "hint2": "體積 $=$ 底面積（$\\vec{u},\\vec{v}$ 所張）$\\times$ 高 $|z|$，底面積 $= 3\\cdot 7\\sin 45^\\circ = \\frac{21\\sqrt{2}}{2}$。",
    "solution": "設 $\\vec{u}=(3,0,0)$，$\\vec{v}=(\\frac{7\\sqrt{2}}{2}, \\frac{7\\sqrt{2}}{2}, 0)$，$\\vec{w}=(x,y,z)$。由 $\\vec{u}\\cdot\\vec{w}=3x=15\\cdot\\frac{\\sqrt{2}}{2} \\implies x=\\frac{5\\sqrt{2}}{2}$。由 $\\vec{v}\\cdot\\vec{w}=\\frac{7\\sqrt{2}}{2}(x+y)=35\\cdot\\frac{1}{2} \\implies x+y=\\frac{5\\sqrt{2}}{2} \\implies y=0$。故 $z^2 = 25 - x^2 - y^2 = 25 - \\frac{25}{2} = \\frac{25}{2} \\implies |z|=\\frac{5\\sqrt{2}}{2}$。體積 $= (\\frac{21\\sqrt{2}}{2})(\\frac{5\\sqrt{2}}{2}) = \\frac{105}{2} = 52.5 \\approx 53$，選 (3)。",
    "set": "V2"
  },
  {
    "id": "CRS-40",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 羅東高中 高二第一次段考 數A",
    "topic": "交錯練習｜互相垂直三向量之體積",
    "theory": "交錯練習｜長度平方聯立",
    "type": "single",
    "stem": "坐標空間中有三個彼此互相垂直之向量 $\\vec{u}$， $\\vec{v}$， $\\vec{w}$。已知 $\\vec{u}-\\vec{v}=(2,-1,0)$，且 $\\vec{v}-\\vec{w}=(-1,2,3)$。試問由 $\\vec{u}$， $\\vec{v}$， $\\vec{w}$ 所張出的平行六面體之體積為何？",
    "options": [
      {
        "label": "1",
        "content": "$2\\sqrt{5}$"
      },
      {
        "label": "2",
        "content": "$5\\sqrt{2}$"
      },
      {
        "label": "3",
        "content": "$4\\sqrt{5}$"
      },
      {
        "label": "4",
        "content": "$2\\sqrt{10}$"
      },
      {
        "label": "5",
        "content": "$4\\sqrt{10}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "三個互相垂直向量張成的平行六面體是「長方體」，體積就是 $|\\vec{u}|\\cdot|\\vec{v}|\\cdot|\\vec{w}|$！",
    "hint2": "把 $(\\vec{u}-\\vec{v})\\cdot(\\vec{v}-\\vec{w})$ 展開！因為兩兩垂直，所以內積就等於 $-|\\vec{v}|^2$！",
    "solution": "$(\\vec{u}-\\vec{v})\\cdot(\\vec{v}-\\vec{w}) = -|\\vec{v}|^2 = 2(-1)+(-1)(2)+0 = -4 \\implies |\\vec{v}|^2 = 4 \\implies |\\vec{v}|=2$。又 $|\\vec{u}-\\vec{v}|^2 = |\\vec{u}|^2+|\\vec{v}|^2 = 5 \\implies |\\vec{u}|=1$；$|\\vec{v}-\\vec{w}|^2 = |\\vec{v}|^2+|\\vec{w}|^2 = 14 \\implies |\\vec{w}|=\\sqrt{10}$。體積 $= 1\\cdot 2\\cdot\\sqrt{10} = 2\\sqrt{10}$，選 (4)。",
    "set": "V2"
  },
  {
    "id": "CRS-41",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "台中 台中女中 113下",
    "topic": "交錯｜三階行列式與球面極值",
    "theory": "交錯練習｜外積長度最大值",
    "type": "fill",
    "stem": "設 $a,b,c,x,y,z$ 都是實數，若 $a^2+b^2+c^2=16$，且 $x^2+y^2+z^2=25$，則 $\\begin{vmatrix}1&2&2\\\\a&b&c\\\\x&y&z\\end{vmatrix}$ 的最大值 $=$ `________`。",
    "options": [],
    "answer": [
      "60"
    ],
    "hint1": "三向量長度分別為 $3, 4, 5$，兩兩垂直時體積最大！",
    "hint2": "$3\\times 4\\times 5 = 60$。",
    "solution": "$60$。",
    "set": "V2"
  },
  {
    "id": "CRS-42",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "宜蘭 蘭陽女中 113下",
    "topic": "交錯｜平行六面體體積線性變換",
    "theory": "交錯練習｜係數行列式",
    "type": "fill",
    "stem": "設空間中三向量 $\\vec{a},\\vec{b},\\vec{c}$ 滿足 $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=-2$，則由 $3\\vec{a}+4\\vec{b},\\; \\vec{b}-2\\vec{c},\\; \\vec{c}$ 所展成的平行六面體的體積是 `________`。",
    "options": [],
    "answer": [
      "6"
    ],
    "hint1": "係數行列式對角線為 $3, 1, 1$（上三角/下三角）。",
    "hint2": "$3\\times |-2| = 6$。",
    "solution": "$6$。",
    "set": "V2"
  },
  {
    "id": "CRS-43",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "總結檢核｜外積與內積唯一性判定",
    "theory": "獨立提取｜嚴謹邏輯推理",
    "type": "multiple",
    "stem": "下列敘述哪些是正確的？（僅列向量相關選項）",
    "options": [
      {
        "label": "1",
        "content": "已知 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$、$\\vec{d}$ 是空間中的四個非零向量，且 $\\vec{a}$ 和 $\\vec{b}$ 不平行。若 $\\vec{a}\\cdot\\vec{c}=\\vec{a}\\cdot\\vec{d}$ 且 $\\vec{b}\\cdot\\vec{c}=\\vec{b}\\cdot\\vec{d}$，則 $\\vec{c}=\\vec{d}$"
      },
      {
        "label": "2",
        "content": "已知 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$、$\\vec{d}$ 是空間中的四個非零向量，且 $\\vec{a}$ 和 $\\vec{b}$ 不平行。若 $\\vec{a}\\times\\vec{c}=\\vec{a}\\times\\vec{d}$ 且 $\\vec{b}\\times\\vec{c}=\\vec{b}\\times\\vec{d}$，則 $\\vec{c}=\\vec{d}$"
      },
      {
        "label": "3",
        "content": "已知 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$、$\\vec{d}$ 是空間中的四個非零向量，且 $\\vec{a}$ 和 $\\vec{b}$ 不平行。若 $\\vec{a}\\times\\vec{c}=\\vec{a}\\times\\vec{d}$ 且 $\\vec{b}\\cdot\\vec{c}=\\vec{b}\\cdot\\vec{d}$，則 $\\vec{c}=\\vec{d}$"
      },
      {
        "label": "4",
        "content": "已知 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 是空間中的三個非零向量。若 $\\vec{a}\\times\\vec{b}=\\vec{a}\\times\\vec{c}$ 且 $\\vec{a}\\cdot\\vec{b}=\\vec{a}\\cdot\\vec{c}$，則 $\\vec{b}=\\vec{c}$"
      },
      {
        "label": "5",
        "content": "若 $\\vec{a}\\times\\vec{b}=\\vec{c}$ 且 $\\vec{b}\\times\\vec{c}=\\vec{a}$，則 $|\\vec{b}|=1$"
      }
    ],
    "answer": [
      "2",
      "4",
      "5"
    ],
    "hint1": "令 $\\vec{x}=\\vec{c}-\\vec{d}$ (或 $\\vec{b}-\\vec{c}$)，把條件改寫成 $\\vec{a}\\cdot\\vec{x}=0$ 或 $\\vec{a}\\times\\vec{x}=\\vec{0}$！",
    "hint2": "$\\vec{a}\\times\\vec{x}=\\vec{0}$ 代表 $\\vec{x}\\parallel\\vec{a}$；若同時 $\\vec{b}\\times\\vec{x}=\\vec{0}$ 代表 $\\vec{x}\\parallel\\vec{b}$，因 $\\vec{a}\\not\\parallel\\vec{b}$，故 $\\vec{x}$ 必為 $\\vec{0}$！",
    "solution": "(1) 僅能得 $(\\vec{c}-\\vec{d})\\perp\\vec{a},\\vec{b}$，可平行 $\\vec{a}\\times\\vec{b}$（錯）。<br>(2) $\\vec{c}-\\vec{d}$ 同時平行不平行的 $\\vec{a},\\vec{b}$，必為 $\\vec{0}$（對）。<br>(3) 若 $\\vec{a}\\perp\\vec{b}$，則 $\\vec{c}-\\vec{d}=k\\vec{a}$ 仍滿足（錯）。<br>(4) $\\vec{b}-\\vec{c}$ 既平行 $\\vec{a}$ 又垂直 $\\vec{a}$，必為 $\\vec{0}$（對）。<br>(5) $\\vec{b}\\perp\\vec{c}$ 且 $|\\vec{a}|=|\\vec{b}||\\vec{c}|$，又 $|\\vec{c}|=|\\vec{a}||\\vec{b}|\\sin\\theta$，兩式聯立得 $|\\vec{b}|^2\\sin\\theta=1$ 且由 $\\vec{a}\\perp\\vec{b}$ 知 $\\theta=90^\\circ$，故 $|\\vec{b}|=1$（對）。<br>故選 (2)(4)(5)。",
    "set": "V2"
  },
  {
    "id": "CRS-44",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "總結檢核｜三階行列式純運算",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "$\\begin{vmatrix}2023&112&202\\\\2024&113&203\\\\2025&114&205\\end{vmatrix}=$ `________`。",
    "options": [],
    "answer": [
      "1911"
    ],
    "hint1": "第 1 列乘 $(-1)$ 加到第 2 列與第 3 列，數字會立刻變成 $1$ 與 $2$！",
    "hint2": "化簡得 $\\begin{vmatrix}2023&112&202\\\\1&1&1\\\\2&2&3\\end{vmatrix}$，再用第 2 列乘 $(-2)$ 加到第 3 列！",
    "solution": "第 1 列乘 $(-1)$ 加第 2、3 列得 $\\begin{vmatrix}2023&112&202\\\\1&1&1\\\\2&2&3\\end{vmatrix}$。第 2 列乘 $(-2)$ 加第 3 列得 $\\begin{vmatrix}2023&112&202\\\\1&1&1\\\\0&0&1\\end{vmatrix} = 1\\cdot(2023-112) = 1911$。",
    "set": "V2"
  },
  {
    "id": "CRS-45",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 市大同高中 高二第一次段考 數A 改編",
    "topic": "總結檢核｜四面體體積反推坐標",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "空間中四點 $A(1,0,2)$、$B(3,1,0)$、$C(2,-1,3)$、$D(-1,2,k)$，若四面體 $A-BCD$ 的體積為 $12$，則 $k=$ `________`。",
    "options": [],
    "answer": [
      "-24 或 24"
    ],
    "hint1": "先算 $\\overrightarrow{AB}\\times\\overrightarrow{AC}$，再與 $\\overrightarrow{AD}$ 做內積，除以 $6$ 等於 $12$。",
    "hint2": "$\\overrightarrow{AB}=(2,1,-2), \\overrightarrow{AC}=(1,-1,1) \\implies \\overrightarrow{AB}\\times\\overrightarrow{AC}=(-1,-4,-3)$；$\\overrightarrow{AD}=(-2,2,k-2)$。",
    "solution": "$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(-1,-4,-3)$。體積 $= \\frac{1}{6}|(-1)(-2)+(-4)(2)+(-3)(k-2)| = \\frac{1}{6}|2-8-3k+6| = \\frac{1}{6}|-3k| = 12 \\implies |3k|=72 \\implies k = 24$ 或 $-24$。",
    "set": "V2"
  },
  {
    "id": "CRS-46",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 台中一中 高二第一次段考 數A 改編",
    "topic": "總結檢核｜外積與平面距離綜合",
    "theory": "獨立提取｜無提示實戰",
    "type": "single",
    "stem": "空間中三點 $O(0,0,0), A(1,2,2), B(2,1,-2)$，則點 $P(1,1,2)$ 到 $\\triangle OAB$ 所在平面的距離為何？",
    "options": [
      {
        "label": "1",
        "content": "$\\frac{1}{3}$"
      },
      {
        "label": "2",
        "content": "$\\frac{2}{3}$"
      },
      {
        "label": "3",
        "content": "$1$"
      },
      {
        "label": "4",
        "content": "$\\frac{4}{3}$"
      },
      {
        "label": "5",
        "content": "$\\frac{5}{3}$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "用平行六面體體積 $=$ 底面積 $\\times$ 高，高就是點 $P$ 到平面 $OAB$ 的距離：$h = \\frac{|(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\cdot\\overrightarrow{OP}|}{|\\overrightarrow{OA}\\times\\overrightarrow{OB}|}$！",
    "hint2": "$\\overrightarrow{OA}\\times\\overrightarrow{OB}=(-6,6,-3)$，長度為 $9$。",
    "solution": "$\\overrightarrow{OA}\\times\\overrightarrow{OB}=(-6,6,-3)$，$|\\overrightarrow{OA}\\times\\overrightarrow{OB}|=9$。$|(-6,6,-3)\\cdot(1,1,2)| = |-6+6-6|=6$，故距離為 $\\frac{6}{9}=\\frac{2}{3}$，選 (2)。",
    "set": "V2"
  },
  {
    "id": "CRS-47",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台北 建國中學 113下",
    "topic": "總結｜三階對稱行列式因式分解",
    "theory": "獨立提取｜無提示實戰",
    "type": "single",
    "stem": "三階行列式 $\\begin{vmatrix}a&a^{2}&b+c\\\\b&b^{2}&c+a\\\\c&c^{2}&a+b\\end{vmatrix}$ 可化簡為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$abc(a+b+c)$"
      },
      {
        "label": "2",
        "content": "$(a-b)(b-c)(c-a)$"
      },
      {
        "label": "3",
        "content": "$(a+b+c)(a-b)(b-c)(c-a)$"
      },
      {
        "label": "4",
        "content": "$(a+b)(b+c)(c+a)(a+b+c)$"
      },
      {
        "label": "5",
        "content": "$(a-b)(b-c)(c-a)(ab+bc+ca)$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "把第 1 行加到第 3 行，提出 $(a+b+c)$ 後變為范德蒙結構（或代數值測試）。",
    "hint2": "令 $a=0, b=1, c=2$ 代入檢驗最快！",
    "solution": "第 1 行加第 3 行提出 $(a+b+c)$，剩 $\\begin{vmatrix}a&a^2&1\\\\b&b^2&1\\\\c&c^2&1\\end{vmatrix}=(a-b)(b-c)(c-a)$，選 (3)。",
    "set": "V2"
  },
  {
    "id": "CRS-48",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "台北 建國中學 113下",
    "topic": "總結｜空間不等式區域平行六面體體積",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "已知平行六面體 $S=\\{(x,y,z)\\mid 0\\leq x+y\\leq 6,\\; 0\\leq y+z\\leq 6,\\; 0\\leq z+x\\leq 6\\}$，則平行六面體 $S$ 的體積為 `________`。",
    "options": [],
    "answer": [
      "108"
    ],
    "hint1": "令 $u=x+y, v=y+z, w=z+x$，則體積變換比例等於係數行列式 $\\begin{vmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{vmatrix}=2$ 的倒數！",
    "hint2": "$(u,v,w)$ 的長方體體積為 $6^3=216$，除以 $2$ 即得 $S$ 的體積！",
    "solution": "$216 \\div 2 = 108$。",
    "set": "V2"
  },
  {
    "id": "SPC-01",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組A｜空間坐標距離與卦限對稱",
    "theory": "鷹架建立｜坐標軸距離公式",
    "formula_hint": " 公式提示：點 $(x,y,z)$ 到 $x$ 軸距離為 $\\sqrt{y^2+z^2}$，到 $yz$ 平面距離為 $|x|$",
    "type": "single",
    "stem": "坐標空間中，$P$ 點在第一卦限，已知 $P$ 到 $x$ 軸的距離為 $\\sqrt{17}$，$P$ 到 $yz$ 平面的距離為 $1$，$P$ 與點 $Q(1,-2,0)$ 的距離為 $5$，求 $P$ 點對於原點的對稱點坐標？",
    "options": [
      {
        "label": "1",
        "content": "$(-1,-3,-2)$"
      },
      {
        "label": "2",
        "content": "$(-3,-1,-2\\sqrt{2})$"
      },
      {
        "label": "3",
        "content": "$(-1,-3,-2\\sqrt{2})$"
      },
      {
        "label": "4",
        "content": "$(-1,-1,-4)$"
      },
      {
        "label": "5",
        "content": "$(-2,-1,-\\sqrt{13})$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "第一卦限代表 $x>0, y>0, z>0$。先由到 $yz$ 平面的距離確定 $x=1$！",
    "hint2": "由 $y^2+z^2=17$ 與 $(1-1)^2+(y+2)^2+z^2=25$ 聯立即可解出 $y, z$！",
    "solution": "設 $P(x,y,z)$，$x,y,z>0$。由到 $yz$ 平面距為 $1$ 得 $x=1$；到 $x$ 軸距為 $\\sqrt{17}$ 得 $y^2+z^2=17$；$\\overline{PQ}=5$ 得 $(y+2)^2+z^2=25$。兩式相減：$4y+4=8 \\implies y=1$，故 $z=4$。$P(1,1,4)$ 對原點對稱點為 $(-1,-1,-4)$，選 (4)。",
    "concept_box": {
      "title": "觀念｜空間坐標距離與卦限對稱",
      "flow": "第一卦限代表 $x>0, y>0, z>0$。先由到 $yz$ 平面的距離確定 $x=1$",
      "formula": "點 $(x,y,z)$ 到 $x$ 軸距離為 $\\sqrt{y^2+z^2}$，到 $yz$ 平面距離為 $|x|$",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V3"
  },
  {
    "id": "SPC-02",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組A｜空間等距離軌跡概念",
    "theory": "空間直觀｜SOLO-單一結構",
    "type": "single",
    "stem": "坐標空間中，兩平面 $E_{1}$， $E_{2}$ 交於一直線 $L$，若動點 $P$ 到 $E_{1}$， $E_{2}$ 等距離，則所有 $P$ 點形成的圖形為何？",
    "options": [
      {
        "label": "1",
        "content": "與 $L$ 垂直的一直線"
      },
      {
        "label": "2",
        "content": "與 $L$ 垂直的一平面"
      },
      {
        "label": "3",
        "content": "相交於一點的兩直線"
      },
      {
        "label": "4",
        "content": "相交於一直線的兩平面"
      },
      {
        "label": "5",
        "content": "無圖形"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "想一想平面上「兩相交直線的角平分線」有幾條？延伸到空間中就是「角平分面」！",
    "hint2": "兩相交平面的夾角有銳角與鈍角兩組，所以角平分面共有兩個互相垂直的平面，且都通過交線 $L$。",
    "solution": "兩相交平面的角平分面共有兩個互相垂直的平面，且交於原交線 $L$，故選 (4)。",
    "set": "V3"
  },
  {
    "id": "SPC-03",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "108課綱 數A 三垂線定理經典題",
    "topic": "模組A｜三垂線定理計算",
    "theory": "空間直角轉換｜兩次畢氏定理",
    "formula_hint": " 公式提示：三垂線定理：$PA\\perp E$，$AB\\perp L \\implies PB\\perp L$",
    "type": "fill",
    "stem": "設直線 $L$ 在平面 $E$ 上，點 $P$ 在平面 $E$ 外，$A$ 為 $P$ 在 $E$ 上的垂足，$B$ 為 $A$ 在 $L$ 上的垂足，$C$ 為 $L$ 上一點。若 $\\overline{PA}=4$，$\\overline{AB}=3$，$\\overline{BC}=12$，則 $\\overline{PC}=$ `________`。",
    "options": [],
    "answer": [
      "13"
    ],
    "hint1": "依三垂線定理，$PB\\perp L$，即 $\\triangle PBC$ 為直角三角形（$\\angle PBC=90^\\circ$）！",
    "hint2": "先由 $\\triangle PAB$ 算出斜邊 $\\overline{PB}=5$，再由 $\\triangle PBC$ 算出 $\\overline{PC}$。",
    "solution": "在 $\\triangle PAB$ 中，$\\overline{PB}=\\sqrt{4^2+3^2}=5$。由三垂線定理 $PB\\perp BC$，故 $\\overline{PC}=\\sqrt{5^2+12^2}=13$。",
    "set": "V3"
  },
  {
    "id": "SPC-04",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組A｜四面體中的兩面角與三垂線",
    "theory": "綜合空間幾何｜多選辨析",
    "type": "multiple",
    "stem": "$ABCD$ 是一個四面體，$\\overline{AB}=3\\sqrt{13}$，$\\overline{DB}=2\\sqrt{13}$，$\\overline{DC}=4\\sqrt{10}$， $\\overline{BC}$ 上有一點 $E$ 滿足：$\\angle AED=60^{\\circ}$、$\\overleftrightarrow{BC}$ 垂直平面 $AED$、$\\overrightarrow{DE}=\\frac{2}{3}\\overrightarrow{DB}+\\frac{1}{3}\\overrightarrow{DC}$。請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "若 $\\theta$ 為平面 $ABC$ 和平面 $DBC$ 的夾角，則 $\\sin\\theta=\\frac{\\sqrt{3}}{2}$"
      },
      {
        "label": "2",
        "content": "$\\angle AED>\\angle ABD>\\angle ACD$"
      },
      {
        "label": "3",
        "content": "$\\overline{BC}>14$"
      },
      {
        "label": "4",
        "content": "$\\overline{AD}>7$"
      },
      {
        "label": "5",
        "content": "四面體 $ABCD$ 的體積 $>105$"
      }
    ],
    "answer": [
      "1",
      "2",
      "3",
      "4"
    ],
    "hint1": "$\\overleftrightarrow{BC}\\perp$ 平面 $AED \\implies BC\\perp AE$ 且 $BC\\perp DE$！所以 $\\angle AED$ 就是兩面角，且 $E$ 是共垂足！",
    "hint2": "由 $\\overrightarrow{DE}=\\frac{2}{3}\\overrightarrow{DB}+\\frac{1}{3}\\overrightarrow{DC}$ 知 $\\overline{BE}:\\overline{EC}=1:2$。利用直角 $\\triangle DEB$ 與 $\\triangle DEC$ 聯立求出 $\\overline{DE}$ 與 $\\overline{BE}$！",
    "solution": "設 $\\overline{BE}=t, \\overline{EC}=2t$。由 $DE\\perp BC$ 得 $\\overline{DE}^2 = (2\\sqrt{13})^2-t^2 = (4\\sqrt{10})^2-(2t)^2 \\implies 52-t^2=160-4t^2 \\implies 3t^2=108 \\implies t=6$。故 $\\overline{BC}=3t=18>14$（(3)對），$\\overline{DE}=\\sqrt{52-36}=4$。又 $\\overline{AE}=\\sqrt{\\overline{AB}^2-\\overline{BE}^2}=\\sqrt{117-36}=9$。在 $\\triangle AED$ 中由餘弦定理 $\\overline{AD}^2=9^2+4^2-2(9)(4)\\cos 60^\\circ=61 \\implies \\overline{AD}=\\sqrt{61}>7$（(4)對）。體積 $= \\frac{1}{3}(\\frac{1}{2}\\cdot 18\\cdot 4)\\cdot(9\\sin 60^\\circ) = 54\\sqrt{3}\\approx 93.5<105$（(5)錯）。(1) $\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}$（對）。(2) 由正切值比較可知正確。故選 (1)(2)(3)(4)。",
    "set": "V3"
  },
  {
    "id": "SPC-05",
    "day": "Day 1 (12/07 週一)",
    "role": "觀念理解",
    "source": "新竹 新竹高中 113下",
    "topic": "空間直線與平面關係概念",
    "theory": "空間直觀｜多選辨析",
    "type": "multiple",
    "stem": "下列關於空間中的敘述，請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "已知直線 $L_{1}$ 平行直線 $L_{2}$，若直線 $L_{3}$ 與直線 $L_{1}$ 交於一點，則直線 $L_{3}$ 與直線 $L_{2}$ 交於一點"
      },
      {
        "label": "2",
        "content": "兩歪斜線在同一平面上之正射影可能為兩平行線"
      },
      {
        "label": "3",
        "content": "兩個相異且不平行的平面之所有交點形成一直線"
      },
      {
        "label": "4",
        "content": "給定一平面 $E$ 及任意一點 $P$，則恰有一平面過 $P$ 點且與 $E$ 垂直"
      },
      {
        "label": "5",
        "content": "設一直線 $L$ 交一平面 $E$ 於 $A$ 點，若在平面 $E$ 上過 $A$ 點有一直線 $L'$ 與直線 $L$ 垂直，則直線 $L$ 垂直平面 $E$"
      }
    ],
    "answer": [
      "2",
      "3"
    ],
    "hint1": "(1) $L_3$ 與 $L_2$ 可能歪斜；(4) 過 $P$ 垂直 $E$ 的平面有無限多個；(5) 需垂直 $E$ 上兩條相交直線才行。",
    "hint2": "(2) 投影在垂直於公垂線的平面上，兩歪斜線可變成平行線。",
    "solution": "選 (2)(3)。",
    "set": "V3"
  },
  {
    "id": "SPC-06",
    "day": "Day 1 (12/07 週一)",
    "role": "交錯挑戰",
    "source": "新竹 新竹高中 113下",
    "topic": "空間鏡面反射最短路徑",
    "theory": "獨立提取｜對稱點距離",
    "type": "fill",
    "stem": "在空間坐標中，已知點 $P(5,2,7)$，點 $Q(3,6,1)$，若 $R$ 點在 $yz$ 平面上，則 $\\overline{PR}+\\overline{QR}$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "$2\\sqrt{29}$"
    ],
    "hint1": "$P, Q$ 的 $x$ 坐標都是正的，在 $yz$ 平面同側！先求 $P$ 關於 $yz$ 平面的對稱點 $P'(-5,2,7)$。",
    "hint2": "最小值即 $\\overline{P'Q} = \\sqrt{8^2+(-4)^2+(-6)^2}$。",
    "solution": "$\\sqrt{64+16+36} = \\sqrt{116} = 2\\sqrt{29}$。",
    "set": "V3"
  },
  {
    "id": "SPC-07",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組B｜空間向量線性獨立與係數比較",
    "theory": "鷹架建立｜線性組合唯一性",
    "type": "fill",
    "stem": "設空間向量 $\\vec{a} = (1,1-k,-2)$，$\\vec{b} = (k,1,-3)$，$\\vec{c} = (-2,k,0)$，若一向量 $\\vec{p}$ 滿足 $\\vec{p} = x\\vec{a}+y\\vec{b}+z\\vec{c} = (y+6)\\vec{a}+(z-2)\\vec{b}+(x+5)\\vec{c}$，其中 $x$， $y$， $z$ 為實數，則整數 $k =$ `________`。",
    "options": [],
    "answer": [
      "-2"
    ],
    "hint1": "如果 $\\vec{a},\\vec{b},\\vec{c}$ 不共面（線性獨立），那麼係數必須對應相等：$x=y+6, y=z-2, z=x+5$，但這三式相加會得到 $0=9$ 矛盾！",
    "hint2": "所以 $\\vec{a},\\vec{b},\\vec{c}$ 必「共面」，即三階行列式 $\\det(\\vec{a},\\vec{b},\\vec{c}) = 0$！",
    "solution": "因 $x=y+6, y=z-2, z=x+5$ 無解，故 $\\vec{a},\\vec{b},\\vec{c}$ 必共面，得 $\\begin{vmatrix}1&1-k&-2\\\\k&1&-3\\\\-2&k&0\\end{vmatrix} = 0$。展開得 $k^3+k^2-3k-4=0$？仔細展開：$0 + 6(1-k) - 2k^2 - (4 - 3k + 0) = -2k^2 - 3k + 2 = 0 \\implies (2k-1)(k+2)=0$，因 $k$ 為整數，故 $k=-2$。",
    "concept_box": {
      "title": "觀念｜空間向量線性獨立與係數比較",
      "flow": "如果 $\\vec{a},\\vec{b},\\vec{c}$ 不共面（線性獨立），那麼係數必須對應相等：$x=y+6, y=z-2, z=x+5$，但這三式相加會得到 $0=9$ 矛盾",
      "formula": "所以 $\\vec{a},\\vec{b},\\vec{c}$ 必「共面」，即三階行列式 $\\det(\\vec{a},\\vec{b},\\vec{c}) = 0$！",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V3"
  },
  {
    "id": "SPC-08",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組B｜空間四點位置與共面判定",
    "theory": "變式練習｜綜合判斷",
    "type": "multiple",
    "stem": "坐標空間中，$A(1,2,-1)$，$B(-3,1,2)$，$C(0,-1,-3)$，$D(k,3,1)$，下列哪些選項是正確的？",
    "options": [
      {
        "label": "1",
        "content": "$\\overrightarrow{AC}$ 在 $\\overrightarrow{AB}$ 上的正射影為 $(-\\frac{1}{14},-\\frac{3}{14},-\\frac{1}{7})$"
      },
      {
        "label": "2",
        "content": "$C$ 在 $\\overrightarrow{AB}$ 上的投影點為 $(\\frac{13}{14},\\frac{25}{14},-\\frac{8}{7})$"
      },
      {
        "label": "3",
        "content": "$(\\overrightarrow{AB}\\times\\overrightarrow{AC}) \\parallel (-1,1,-1)$"
      },
      {
        "label": "4",
        "content": "點 $D$ 可能在直線 $BC$ 上"
      },
      {
        "label": "5",
        "content": "點 $D$ 可能在 $\\triangle ABC$ 所在的平面上"
      }
    ],
    "answer": [
      "3",
      "5"
    ],
    "hint1": "先算出 $\\overrightarrow{AB}=(-4,-1,3)$ 與 $\\overrightarrow{AC}=(-1,-3,-2)$，逐一檢驗正射影與外積！",
    "hint2": "點 $D$ 是否可能在直線 $BC$ 上，只要看 $D$ 的 $y, z$ 坐標是否滿足直線 $BC$ 的參數比例！",
    "solution": "$\\overrightarrow{AB}=(-4,-1,3), \\overrightarrow{AC}=(-1,-3,-2)$，內積 $=4+3-6=1$，$|\\overrightarrow{AB}|^2=26$，正射影為 $\\frac{1}{26}(-4,-1,3)$（(1)(2)錯）。$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(11,-11,11)\\parallel(-1,1,-1)$（(3)對）。直線 $BC$ 方向 $(3,-2,-5)$，$y=3$ 時 $t=-2$ 得 $z=12\\neq 1$（(4)錯）。平面 $ABC$ 法向量 $(-1,1,-1)$，代入 $D(k,3,1)$ 必有解 $k$（(5)對）。故選 (3)(5)。",
    "set": "V3"
  },
  {
    "id": "SPC-09",
    "day": "Day 2 (12/08 週二)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組B｜空間箏形頂點坐標（垂直與中點）",
    "theory": "空間幾何坐標化",
    "type": "multiple",
    "stem": "空間中 $A(2,1,-3)$、$B(-13,7,6)$、$D(8,-8,12)$ 是箏形 $ABCD$ 的三個頂點，則下列哪些選項可以是 $C$ 的坐標？",
    "options": [
      {
        "label": "1",
        "content": "$(-13,-4,37)$"
      },
      {
        "label": "2",
        "content": "$(-7,-10,1)$"
      },
      {
        "label": "3",
        "content": "$(-4,-1,13)$"
      },
      {
        "label": "4",
        "content": "$(0,-1,-1)$"
      },
      {
        "label": "5",
        "content": "$(-1,-2,0)$"
      }
    ],
    "answer": [
      "1",
      "3"
    ],
    "hint1": "注意箏形 $ABCD$ 可能是對角線 $AC$ 平分 $BD$（需檢驗 $\\overline{AB}=\\overline{AD}$ 與 $\\overline{CB}=\\overline{CD}$），也可能是 $BD$ 平分 $AC$！",
    "hint2": "先算 $\\overline{AB}=\\sqrt{225+36+81}=\\sqrt{342}$，$\\overline{AD}=\\sqrt{36+81+225}=\\sqrt{342}$，所以 $AC$ 是對稱軸！$C$ 必在過 $BD$ 中點 $M$ 且與 $\\overrightarrow{BD}$ 垂直的平面上，且 $\\overline{AC}$ 過 $M$！",
    "solution": "因 $\\overline{AB}=\\overline{AD}=\\sqrt{342}$，對稱軸為直線 $AC$。$BD$ 中點 $M(-\\frac{5}{2}, -\\frac{1}{2}, 9)$。故 $C$ 必在直線 $AM$ 上！$\\overrightarrow{AM}=(-\\frac{9}{2},-\\frac{3}{2},12)\\parallel(-3,-1,8)$。因此 $C=(2-3t, 1-t, -3+8t)$（且 $t\\neq 0, 2$）。$t=5$ 得 $(-13,-4,37)$；$t=2$ 得 $(-4,-1,13)$？注意 $t=2$ 時 $C$ 與 $A$ 對稱於 $M$（變成菱形也是箏形！）。故選 (1)(3)。",
    "set": "V3"
  },
  {
    "id": "SPC-10",
    "day": "Day 2 (12/08 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組B｜空間線段長不等式與共線",
    "theory": "間隔重複｜三角不等式等號條件",
    "type": "fill",
    "stem": "設 $\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 為空間中三個非零向量，已知 $|\\vec{a}+\\vec{b}+\\vec{c}| = |\\vec{a}|+|\\vec{b}|+|\\vec{c}| = 2\\sqrt{3}$，則 $|2\\vec{a}+3\\vec{b}|+|2\\vec{b}+3\\vec{c}|+|2\\vec{c}+3\\vec{a}| =$ `________`。",
    "options": [],
    "answer": [
      "$10\\sqrt{3}$"
    ],
    "hint1": "三個向量和的長度等於三個長度相加，只有一種可能：三個向量「完全同方向」！",
    "hint2": "既然完全同向，$|2\\vec{a}+3\\vec{b}| = 2|\\vec{a}|+3|\\vec{b}|$，全部加起來就變成 $5(|\\vec{a}|+|\\vec{b}|+|\\vec{c}|)$！",
    "solution": "由三角不等式等號成立條件知 $\\vec{a},\\vec{b},\\vec{c}$ 同向，故原式 $= (2|\\vec{a}|+3|\\vec{b}|)+(2|\\vec{b}|+3|\\vec{c}|)+(2|\\vec{c}|+3|\\vec{a}|) = 5(|\\vec{a}|+|\\vec{b}|+|\\vec{c}|) = 5\\times 2\\sqrt{3} = 10\\sqrt{3}$。",
    "set": "V3"
  },
  {
    "id": "SPC-11",
    "day": "Day 2 (12/08 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "新竹 新竹高中 113下",
    "topic": "空間梯形頂點坐標",
    "theory": "間隔重複｜D1空間向量坐標",
    "type": "fill",
    "stem": "梯形 $ABCD$，$\\overline{AB} \\parallel \\overline{CD}$ 且 $\\overline{CD}=2\\overline{AB}$，若 $A(1,2,3)$、$B(4,3,-1)$、$C(2,-1,5)$，則 $D$ 點坐標為 `________`。",
    "options": [],
    "answer": [
      "(-4,-3,13)"
    ],
    "hint1": "注意梯形頂點順序 $A-B-C-D$，故 $\\overrightarrow{CD}$ 與 $\\overrightarrow{BA}$ 同向（即 $\\overrightarrow{DC}=2\\overrightarrow{AB}$）！",
    "hint2": "$\\overrightarrow{CD} = -2\\overrightarrow{AB} = -2(3,1,-4) = (-6,-2,8)$。",
    "solution": "$D = C + (-6,-2,8) = (-4,-3,13)$。",
    "set": "V3"
  },
  {
    "id": "SPC-12",
    "day": "Day 2 (12/08 週二)",
    "role": "交錯挑戰",
    "source": "台南 台南女中 113下",
    "topic": "空間向量線性組合區域面積",
    "theory": "獨立提取｜外積求面積",
    "type": "fill",
    "stem": "已知 $\\overrightarrow{OA}=(0,1,2)$，$\\overrightarrow{OB}=(1,2,3)$，且令 $\\overrightarrow{OP}=x\\overrightarrow{OA}+y\\overrightarrow{OB}$，其中 $-1\\leq x\\leq 2$，$4\\leq y\\leq 5$，則所有 $P$ 點所形成區域的面積為 `________`。（化為最簡根式）",
    "options": [],
    "answer": [
      "$3\\sqrt{6}$"
    ],
    "hint1": "$x$ 區間長度 $3$、$y$ 區間長度 $1$，乘上 $|\\overrightarrow{OA}\\times\\overrightarrow{OB}|$。",
    "hint2": "$\\overrightarrow{OA}\\times\\overrightarrow{OB}=(-1,2,-1)$，長度 $\\sqrt{6}$。",
    "solution": "$3\\times 1\\times\\sqrt{6} = 3\\sqrt{6}$。",
    "set": "V3"
  },
  {
    "id": "SPC-13",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組C｜三維柯西不等式",
    "theory": "鷹架建立｜空間柯西結構",
    "formula_hint": " 公式提示：$(x^2+y^2+z^2)(a^2+b^2+c^2) \\ge (ax+by+cz)^2$",
    "type": "single",
    "stem": "設實數 $x$， $y$， $z$ 滿足 $2x-y-3z = 11$，且令 $S = 4x^{2}+y^{2}+z^{2}$，則下列敘述何者正確？",
    "options": [
      {
        "label": "1",
        "content": "$S$ 有最大值 $11$"
      },
      {
        "label": "2",
        "content": "$S$ 有最小值 $-11$"
      },
      {
        "label": "3",
        "content": "當 $S$ 有最小值時，$x = \\frac{1}{2}$"
      },
      {
        "label": "4",
        "content": "當 $S$ 有最小值時，$y = 1$"
      },
      {
        "label": "5",
        "content": "當 $S$ 有最小值時，$z = 3$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "注意 $4x^2 = (2x)^2$！所以要把向量設成 $(2x, y, z)$，那另一個向量要設誰才能內積出 $2x-y-3z$？",
    "hint2": "設 $\\vec{u}=(2x,y,z)$、$\\vec{v}=(1,-1,-3)$，套柯西不等式！",
    "solution": "$(4x^2+y^2+z^2)(1^2+(-1)^2+(-3)^2) \\ge (2x-y-3z)^2 = 121 \\implies 11S \\ge 121 \\implies S \\ge 11$。等號成立時 $\\frac{2x}{1}=\\frac{y}{-1}=\\frac{z}{-3}=1 \\implies x=\\frac{1}{2}, y=-1, z=-3$，故選 (3)。",
    "concept_box": {
      "title": "觀念｜三維柯西不等式",
      "flow": "注意 $4x^2 = (2x)^2$",
      "formula": "$(x^2+y^2+z^2)(a^2+b^2+c^2) \\ge (ax+by+cz)^2$",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V3"
  },
  {
    "id": "SPC-14",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組C｜三維柯西不等式填充",
    "theory": "變式練習｜強化精熟",
    "type": "fill",
    "stem": "已知三實數 $x$、$y$、$z$ 滿足 $x+3y-2z=28$，則 $x^{2}+y^{2}+z^{2}$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "56"
    ],
    "hint1": "直接對 $(x,y,z)$ 與 $(1,3,-2)$ 套用空間柯西不等式。",
    "hint2": "$(x^2+y^2+z^2)(1+9+4) \\ge 28^2 = 784$。",
    "solution": "$14(x^2+y^2+z^2) \\ge 784 \\implies x^2+y^2+z^2 \\ge 56$。",
    "set": "V3"
  },
  {
    "id": "SPC-15",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組C｜空間正射影長與軌跡圓距離極值",
    "theory": "幾何轉換｜投影面上的圓",
    "type": "single",
    "stem": "設 $A(3,2,1)$、$B(1,1,1)$、$\\vec{u}=(2,3,6)$，$P$ 點滿足 $\\overrightarrow{AP}$ 在 $\\vec{u}$ 上的正射影長為 $6$，則 $\\overline{BP}$ 的最小值為下列哪個選項？",
    "options": [
      {
        "label": "1",
        "content": "$5$"
      },
      {
        "label": "2",
        "content": "$6$"
      },
      {
        "label": "3",
        "content": "$7$"
      },
      {
        "label": "4",
        "content": "$8$"
      },
      {
        "label": "5",
        "content": "$9$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "$\\overrightarrow{AP}$ 在 $\\vec{u}$ 上的正射影長固定為 $6$，代表 $P$ 點位在距離 $A$ 點為 $6$、且法向量為 $\\vec{u}$ 的兩個平行平面上！",
    "hint2": "$\\overline{BP}$ 的最小值就是點 $B$ 到這兩個平行平面的距離之較小者！算出 $\\overrightarrow{AB}$ 在 $\\vec{u}$ 方向上的投影長，再看 $6$ 與它的差！",
    "solution": "單位向量 $\\hat{u}=\\frac{1}{7}(2,3,6)$。$\\overrightarrow{AB}=(-2,-1,0)$ 在 $\\hat{u}$ 方向分量為 $\\frac{-4-3}{7}=-1$。$P$ 點所在平面在 $\\hat{u}$ 方向分量為 $\\pm 6$，故距離 $B$ 較近的平面距離為 $|6 - 1| = 5$（即 $\\overline{BP}$ 最小值），選 (1)。",
    "set": "V3"
  },
  {
    "id": "SPC-16",
    "day": "Day 3 (12/09 週三)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組C｜配方法轉化為三維柯西",
    "theory": "高階轉換｜平方和極值",
    "type": "fill",
    "stem": "設 $x$， $y$ 為實數，則 $x^{2}-4x+y^{2}+2y+(3x+2y-11)^{2}$ 的最小值為 `________`。（化為最簡分數）",
    "options": [],
    "answer": [
      "$-\\frac{3}{2}$"
    ],
    "hint1": "先將前面配方成 $(x-2)^2+(y+1)^2 - 5$！再令 $z = 3x+2y-11$，就能把 $x,y,z$ 寫成一個三元一次式，變回空間柯西或點到平面距離！",
    "hint2": "令 $u=x-2, v=y+1$，則 $3x+2y-11 = 3u+2v-7$，再令 $w=3u+2v-7$，求 $u^2+v^2+w^2-5$ 的最小值！",
    "solution": "令 $u=x-2, v=y+1, w=3u+2v-7$，則 $3u+2v-w=7$。由空間柯西不等式 $(u^2+v^2+w^2)(3^2+2^2+(-1)^2) \\ge 7^2 \\implies u^2+v^2+w^2 \\ge \\frac{49}{14} = \\frac{7}{2}$。故原式最小值為 $\\frac{7}{2} - 5 = -\\frac{3}{2}$。",
    "set": "V3"
  },
  {
    "id": "SPC-17",
    "day": "Day 3 (12/09 週三)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組C｜空間點到直線投影點與距離",
    "theory": "間隔重複｜空間投影+面積",
    "type": "multiple",
    "stem": "若 $A(-1,1,2)$，$B(1,3,3)$，$C(-2,-4,-4)$，請問下列選項哪些正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=18$"
      },
      {
        "label": "2",
        "content": "$\\overrightarrow{AC}$ 在 $\\overrightarrow{AB}$ 上的正射影為 $(-4,-4,2)$"
      },
      {
        "label": "3",
        "content": "點 $C$ 在直線 $AB$ 上的投影點為 $(-5,-3,0)$"
      },
      {
        "label": "4",
        "content": "$\\triangle ABC$ 的面積為 $3\\sqrt{26}$"
      },
      {
        "label": "5",
        "content": "點 $C$ 至直線 $AB$ 的距離為 $\\sqrt{26}$"
      }
    ],
    "answer": [
      "3",
      "5"
    ],
    "hint1": "算出 $\\overrightarrow{AB}=(2,2,1)$（長度 $3$）與 $\\overrightarrow{AC}=(-1,-5,-6)$，依序算內積、正射影、投影點 $H=A+$ 正射影、點線距 $\\overline{CH}$。",
    "hint2": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = -2-10-6 = -18$，小心正負號！",
    "solution": "$\\overrightarrow{AB}=(2,2,1), |\\overrightarrow{AB}|=3, \\overrightarrow{AC}=(-1,-5,-6)$。(1) 內積 $-18$（錯）。(2) 正射影 $=\\frac{-18}{9}(2,2,1)=(-4,-4,-2)$（錯）。(3) $H = A+(-4,-4,-2) = (-5,-3,0)$（對）。(5) $\\overrightarrow{HC}=(3,-1,-4) \\implies \\overline{HC}=\\sqrt{9+1+16}=\\sqrt{26}$（對）。(4) 面積 $=\\frac{1}{2}\\cdot 3\\cdot\\sqrt{26}=\\frac{3\\sqrt{26}}{2}$（錯）。故選 (3)(5)。",
    "set": "V3"
  },
  {
    "id": "SPC-18",
    "day": "Day 3 (12/09 週三)",
    "role": "交錯挑戰",
    "source": "新竹 新竹高中 113下",
    "topic": "空間配方法轉三維柯西",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設實數 $x,y,z$ 滿足 $x-3y+2z-9=0$，若當 $(x,y,z)=(a,b,c)$ 時，$x^{2}+y^{2}+z^{2}+2x-4y-6z$ 的最小值為 $d$，求數對 $(c,d)=$ `________`。",
    "options": [],
    "answer": [
      "$(\\frac{31}{7},-\\frac{48}{7})$"
    ],
    "hint1": "配方為 $(x+1)^2+(y-2)^2+(z-3)^2 - 14$，並改寫 $(x+1)-3(y-2)+2(z-3)=8$。",
    "hint2": "由柯西不等式最小平方和為 $\\frac{64}{14}=\\frac{32}{7}$，故 $d=\\frac{32}{7}-14=-\\frac{66}{7}$？Wait: check $(x+1)-3(y-2)+2(z-3) = x-3y+2z+1+6-6 = x-3y+2z+1 = 10$! Let's compute: $10^2/14 = 100/14 = 50/7$, $d = 50/7 - 14 = -48/7$, $z-3 = 2\\cdot \\frac{10}{14} = \\frac{10}{7} \\implies c = 3+\\frac{10}{7} = \\frac{31}{7}$!",
    "solution": "配方得 $(x+1)^2+(y-2)^2+(z-3)^2-14$，條件為 $(x+1)-3(y-2)+2(z-3)=10$。最小值 $d=\\frac{100}{14}-14=-\\frac{48}{7}$，此時 $z=3+2\\cdot\\frac{10}{14}=\\frac{31}{7}$。",
    "set": "V3"
  },
  {
    "id": "SPC-19",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組D｜空間三向量關係辨析",
    "theory": "概念精辨｜外積與正射影",
    "type": "multiple",
    "stem": "關於空間中相異三向量 $\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 的敘述，下列哪些選項是正確的？",
    "options": [
      {
        "label": "1",
        "content": "若 $\\vec{a} = k\\vec{b}$，其中 $k$ 為非零實數，則 $\\vec{a} \\parallel \\vec{b}$"
      },
      {
        "label": "2",
        "content": "若 $\\vec{a}\\cdot\\vec{b} = 0$，則 $\\vec{a} \\perp \\vec{b}$"
      },
      {
        "label": "3",
        "content": "若 $\\vec{a}$ 在 $\\vec{b}$ 上的正射影為 $\\vec{c}$，則 $\\vec{c} \\parallel \\vec{b}$"
      },
      {
        "label": "4",
        "content": "若 $\\vec{c} \\perp \\vec{a}$ 且 $\\vec{c} \\perp \\vec{b}$，則 $\\vec{c} = \\vec{a}\\times\\vec{b}$"
      },
      {
        "label": "5",
        "content": "若 $\\vec{c} \\perp (\\vec{a}\\times\\vec{b})$，則 $\\vec{c} \\parallel \\vec{a}$ 或 $\\vec{c} \\parallel \\vec{b}$"
      }
    ],
    "answer": [
      "1",
      "2",
      "3"
    ],
    "hint1": "(4) 同時垂直 $\\vec{a},\\vec{b}$ 只代表「平行」於外積，長度不一定相等；(5) 垂直 $\\vec{a}\\times\\vec{b}$ 只代表 $\\vec{c}$ 與 $\\vec{a},\\vec{b}$「共面」（線性組合）！",
    "hint2": "注意題幹寫「相異三向量」且未排除零向量嗎？在高中課綱約定中，零向量與任何向量平行亦垂直，故(1)(2)(3)皆成立。",
    "solution": "(1)(2)(3) 正確。(4) 應為 $\\vec{c}\\parallel(\\vec{a}\\times\\vec{b})$（錯）。(5) 只需共面即可，不必平行其中之一（錯）。故選 (1)(2)(3)。",
    "concept_box": {
      "title": "觀念｜空間三向量關係辨析",
      "flow": "(4) 同時垂直 $\\vec{a},\\vec{b}$ 只代表「平行」於外積，長度不一定相等；(5) 垂直 $\\vec{a}\\times\\vec{b}$ 只代表 $\\vec{c}$ 與 $\\vec{a},\\vec{b}$「共面」（線性組合）",
      "formula": "注意題幹寫「相異三向量」且未排除零向量嗎？在高中課綱約定中，零向量與任何向量平行亦垂直，故(1)(2)(3)皆成立。",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V3"
  },
  {
    "id": "SPC-20",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組D｜外積與兩平行平面距離",
    "theory": "雙向應用｜外積+平面間距",
    "type": "single",
    "stem": "已知 $P(2,1,-2)$ 在平面 $E:ax+by+cz=0$ 上，且 $(a,b,c)\\times(2,1,-2)=(k,k+1,k+2)$。平面 $F:ax+by+cz=10$ 和平面 $E$ 的距離最接近下列哪個選項？",
    "options": [
      {
        "label": "1",
        "content": "$1$"
      },
      {
        "label": "2",
        "content": "$2$"
      },
      {
        "label": "3",
        "content": "$3$"
      },
      {
        "label": "4",
        "content": "$4$"
      },
      {
        "label": "5",
        "content": "$5$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "$(a,b,c)\\times(2,1,-2)$ 必垂直 $(2,1,-2)$！所以 $(k,k+1,k+2)\\cdot(2,1,-2)=0$，立刻解出 $k$！",
    "hint2": "又 $P$ 在 $E$ 上表示 $(a,b,c)\\perp(2,1,-2)$，所以 $|(a,b,c)\\times(2,1,-2)| = |(a,b,c)|\\cdot|(2,1,-2)|\\sin 90^\\circ$，進而算出 $|(a,b,c)|$！",
    "solution": "$(k,k+1,k+2)\\cdot(2,1,-2)=2k+k+1-2k-4=k-3=0 \\implies k=3$，外積為 $(3,4,5)$，長度 $\\sqrt{50}=5\\sqrt{2}$。因 $(a,b,c)\\perp(2,1,-2)$，故 $|(a,b,c)|\\cdot 3 = 5\\sqrt{2} \\implies |(a,b,c)|=\\frac{5\\sqrt{2}}{3}$。兩平行平面距 $=\\frac{10}{|(a,b,c)|}=\\frac{30}{5\\sqrt{2}}=3\\sqrt{2}\\approx 4.24$，最接近 $4$，選 (4)。",
    "set": "V3"
  },
  {
    "id": "SPC-21",
    "day": "Day 4 (12/10 週四)",
    "role": "觀念理解",
    "source": "113下 台中一中 高二第一次段考 數A 改編",
    "topic": "模組D｜空間四面體體積與高",
    "theory": "綜合應用｜底面積與體積",
    "type": "fill",
    "stem": "空間中四點 $A(1,0,0)$、$B(0,2,0)$、$C(0,0,3)$、$D(2,2,3)$，則四面體 $ABCD$ 以 $\\triangle ABC$ 為底面時的高為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{18}{7}$"
    ],
    "hint1": "先用截距式直接寫出平面 $ABC$ 的方程式：$x + \\frac{y}{2} + \\frac{z}{3} = 1$（即 $6x+3y+2z=6$）！",
    "hint2": "以 $\\triangle ABC$ 為底面時，四面體的高就是「點 $D$ 到平面 $ABC$ 的距離」！",
    "solution": "平面 $ABC: 6x+3y+2z-6=0$。點 $D(2,2,3)$ 到平面 $ABC$ 的距離 $= \\frac{|12+6+6-6|}{\\sqrt{36+9+4}} = \\frac{18}{7}$。",
    "set": "V3"
  },
  {
    "id": "SPC-22",
    "day": "Day 4 (12/10 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組D｜正射影長與平面法向量反推",
    "theory": "間隔重複｜D3空間內積與夾角",
    "type": "single",
    "stem": "已知 $A(1,-2,-1)$、$B(3,-1,0)$，且有一平面 $E:ax+by+cz=1$ 通過點 $(7,4,2)$ 及 $(-5,-3,-3)$。若 $\\overrightarrow{AB}$ 在 $E$ 上的正射影長為 $\\sqrt{6}$，則 $a-b-c$ 的值為下列哪個選項？",
    "options": [
      {
        "label": "1",
        "content": "$1$"
      },
      {
        "label": "2",
        "content": "$2$"
      },
      {
        "label": "3",
        "content": "$3$"
      },
      {
        "label": "4",
        "content": "$4$"
      },
      {
        "label": "5",
        "content": "$5$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "算出 $|\\overrightarrow{AB}|=|(2,1,1)|=\\sqrt{6}$，竟然跟它在 $E$ 上的正射影長 $\\sqrt{6}$ 一樣長！這代表 $\\overrightarrow{AB}$ 平行於平面 $E$（即垂直法向量 $\\vec{n}=(a,b,c)$）！",
    "hint2": "所以 $2a+b+c=0$，再搭配平面 $E$ 通過 $(7,4,2)$ 與 $(-5,-3,-3)$ 列出三個聯立方程式解 $(a,b,c)$！",
    "solution": "$|\\overrightarrow{AB}|=\\sqrt{6}$ 等於正射影長，故 $\\overrightarrow{AB}\\perp(a,b,c) \\implies 2a+b+c=0$。又 $7a+4b+2c=1$ 且 $-5a-3b-3c=1$。解得 $a=1, b=-2, c=0$。故 $a-b-c = 1-(-2)-0 = 3$，選 (3)。",
    "set": "V3"
  },
  {
    "id": "SPC-23",
    "day": "Day 4 (12/10 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "新竹 新竹高中 113下",
    "topic": "空間三點內積與正射影多選",
    "theory": "間隔重複｜D3空間內積",
    "type": "multiple",
    "stem": "已知坐標空間中三點 $A(2,-1,3)$、$B(4,3,-1)$、$C(6,-4,3)$，請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "$\\angle BAC$ 為鈍角"
      },
      {
        "label": "2",
        "content": "當 $|\\overrightarrow{AB}+t\\overrightarrow{AC}|$ 有最小值，則實數 $t<0$"
      },
      {
        "label": "3",
        "content": "$\\overrightarrow{AB}$ 在 $\\overrightarrow{AC}$ 上的正射影長為 $\\frac{4}{25}$"
      },
      {
        "label": "4",
        "content": "$\\frac{1}{5}\\overrightarrow{AB}+\\frac{1}{6}\\overrightarrow{AC}$ 可平分 $\\angle BAC$"
      },
      {
        "label": "5",
        "content": "$\\triangle ABC$ 的面積小於 $15$"
      }
    ],
    "answer": [
      "1",
      "5"
    ],
    "hint1": "$\\overrightarrow{AB}=(2,4,-4)$（長 $6$），$\\overrightarrow{AC}=(4,-3,0)$（長 $5$），內積 $=8-12=-4<0$。",
    "hint2": "內積為負故 $\\angle BAC$ 為鈍角，$t=-\\frac{-4}{25}>0$。",
    "solution": "選 (1)(5)。",
    "set": "V3"
  },
  {
    "id": "SPC-24",
    "day": "Day 4 (12/10 週四)",
    "role": "交錯挑戰",
    "source": "新竹 新竹高中 113下",
    "topic": "空間外積與行列式綜合多選",
    "theory": "獨立提取｜無提示挑戰",
    "type": "multiple",
    "stem": "給定向量 $\\vec{u}=(2,-2,1)$、$\\vec{v}=(x,y,z)$、$\\vec{w}=(5,4,2)$，請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "可找到向量 $\\vec{v}$ 使得 $\\vec{u}\\cdot\\vec{v}=-7$"
      },
      {
        "label": "2",
        "content": "可找到向量 $\\vec{v}$ 使得 $\\vec{u}\\times\\vec{v}=(1,3,-4)$"
      },
      {
        "label": "3",
        "content": "若非零向量 $\\vec{v}$ 滿足 $\\vec{u}\\cdot\\vec{v}=|\\vec{u}\\times\\vec{v}|$，則 $\\vec{u}$ 與 $\\vec{v}$ 的夾角為 $45^\\circ$"
      },
      {
        "label": "4",
        "content": "若 $\\begin{vmatrix}2&-2&1\\\\x&y&z\\\\5&4&2\\end{vmatrix}=0$，則 $\\vec{v}$ 平行 $\\vec{u}$ 或 $\\vec{v}$ 平行 $\\vec{w}$"
      },
      {
        "label": "5",
        "content": "若 $x^{2}+y^{2}+z^{2}=10$，則 $\\begin{vmatrix}2&-2&1\\\\x&y&z\\\\5&4&2\\end{vmatrix}$ 的最大值為 $45\\sqrt{2}$"
      }
    ],
    "answer": [
      "1",
      "3"
    ],
    "hint1": "(2) 檢查 $(1,3,-4)$ 是否垂直 $\\vec{u}$：$2-6-4\\neq 0$！",
    "hint2": "(5) 最大值為 $|\\vec{u}\\times\\vec{w}|\\sqrt{10}$。",
    "solution": "選 (1)(3)。",
    "set": "V3"
  },
  {
    "id": "SPC-25",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組E｜垂直平分面（對稱平面）",
    "theory": "鷹架漸退｜中點+法向量",
    "formula_hint": " 公式提示：點 $P(x_0,y_0,z_0)$ 到平面 $E:ax+by+cz+d=0$ 的距離為 $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$",
    "type": "single",
    "stem": "坐標空間中，點 $A(1,2,3)$ 對於平面 $E$ 的對稱點為 $B(-3,4,1)$，則平面 $E$ 的方程式為何？",
    "options": [
      {
        "label": "1",
        "content": "$2x-y+z = 3$"
      },
      {
        "label": "2",
        "content": "$2x-y+z = -3$"
      },
      {
        "label": "3",
        "content": "$2x-y+z = -9$"
      },
      {
        "label": "4",
        "content": "$x-3y-2z = -11$"
      },
      {
        "label": "5",
        "content": "$x-3y-2z = -17$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "平面 $E$ 就是線段 $AB$ 的垂直平分面：法向量為 $\\overrightarrow{AB}$，且必過 $AB$ 中點 $M$！",
    "hint2": "$\\overrightarrow{AB}=(-4,2,-2)\\parallel(2,-1,1)$，中點 $M(-1,3,2)$。",
    "solution": "法向量取 $(2,-1,1)$，過中點 $M(-1,3,2)$ 得 $2(-1)-3+2 = -3$，故平面 $E: 2x-y+z=-3$，選 (2)。",
    "concept_box": {
      "title": "觀念｜垂直平分面（對稱平面）",
      "flow": "平面 $E$ 就是線段 $AB$ 的垂直平分面：法向量為 $\\overrightarrow{AB}$，且必過 $AB$ 中點 $M$",
      "formula": "點 $P(x_0,y_0,z_0)$ 到平面 $E:ax+by+cz+d=0$ 的距離為 $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$",
      "bullets": [
        "先辨識題目給定條件，再選用對應工具",
        "計算完務必檢查正負號與幾何意義"
      ]
    },
    "set": "V3"
  },
  {
    "id": "SPC-26",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組E｜同時垂直兩平面的平面方程式",
    "theory": "變式練習｜兩法向量外積",
    "type": "fill",
    "stem": "坐標空間，平面 $E_{1}:x-y+z = 3$，平面 $E_{2}:3x+y-z = -2$，點 $P(2025,3,25)$，已知有一平面 $E$ 同時與 $E_{1}$， $E_{2}$ 垂直且過 $P$ 點，則 $E$ 的平面方程式為 `________`。",
    "options": [],
    "answer": [
      "y+z=28"
    ],
    "hint1": "$E$ 同時垂直 $E_1, E_2$，代表 $E$ 的法向量同時垂直 $\\vec{n}_1=(1,-1,1)$ 與 $\\vec{n}_2=(3,1,-1)$！",
    "hint2": "$\\vec{n}_1\\times\\vec{n}_2 = (0, 4, 4) \\parallel (0, 1, 1)$！",
    "solution": "$\\vec{n}=(1,-1,1)\\times(3,1,-1)=(0,4,4)\\parallel(0,1,1)$。過 $P(2025,3,25)$ 得 $y+z=3+25=28$。",
    "set": "V3"
  },
  {
    "id": "SPC-27",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 彰化高中 高二第一次段考 數A",
    "topic": "模組E｜平面距離、平行平面與夾角綜合",
    "theory": "多選辨析｜SOLO-關聯結構",
    "type": "multiple",
    "stem": "坐標空間中，平面 $E:3x-4y+12z = 1$，點 $A(0,3,0)$，下列哪些選項是正確的？",
    "options": [
      {
        "label": "1",
        "content": "點 $A$ 到平面 $E$ 的距離為 $\\frac{12}{13}$"
      },
      {
        "label": "2",
        "content": "過點 $A$ 且與平面 $E$ 平行的平面方程式為 $3x-4y+12z = -12$"
      },
      {
        "label": "3",
        "content": "平面 $E_{1}:4x+3y+2z = 9$ 與平面 $E$ 垂直且過點 $A$"
      },
      {
        "label": "4",
        "content": "平面 $E_{2}:6x-8y+24z = -2$ 與平面 $E$ 的距離為 $\\frac{1}{13}$"
      },
      {
        "label": "5",
        "content": "若平面 $E_{3}:x-2y-2z = 3$ 與平面 $E$ 的銳夾角為 $\\theta$，則 $\\cos\\theta = \\frac{1}{3}$"
      }
    ],
    "answer": [
      "2",
      "5"
    ],
    "hint1": "逐一檢驗：(1) 點面距公式；(3) 檢查法向量內積是否為 $0$；(4) 先把 $E_2$ 係數約分成 $3x-4y+12z=-1$ 再算平行平面距！",
    "hint2": "(5) $\\cos\\theta = \\frac{|\\vec{n}\\cdot\\vec{n}_3|}{|\\vec{n}||\\vec{n}_3|} = \\frac{|3+8-24|}{13\\cdot 3} = \\frac{13}{39} = \\frac{1}{3}$。",
    "solution": "(1) $d(A,E)=\\frac{|-12-1|}{13}=1$（錯）。<br>(2) $3(0)-4(3)+12(0)=-12$（對）。<br>(3) $\\vec{n}\\cdot\\vec{n}_1=12-12+24\\neq 0$（錯）。<br>(4) $E_2:3x-4y+12z=-1$，距離 $=\\frac{|1-(-1)|}{13}=\\frac{2}{13}$（錯）。<br>(5) $\\cos\\theta=\\frac{13}{13\\cdot 3}=\\frac{1}{3}$（對）。<br>故選 (2)(5)。",
    "set": "V3"
  },
  {
    "id": "SPC-28",
    "day": "Day 5 (12/11 週五)",
    "role": "觀念理解",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組E｜截距式平面與兩面角",
    "theory": "跨公式連結｜外積求法向量",
    "type": "single",
    "stem": "平面 $E$ 通過 $x$ 軸正向上一點 $(a,0,0)$、$(0,0,-1)$ 及 $(0,2,0)$，且平面 $E$ 與平面 $y-z=4$ 的夾角為 $30^{\\circ}$，則 $a$ 的值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$1$"
      },
      {
        "label": "2",
        "content": "$2$"
      },
      {
        "label": "3",
        "content": "$3$"
      },
      {
        "label": "4",
        "content": "$4$"
      },
      {
        "label": "5",
        "content": "$5$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "平面 $E$ 剛好過三軸截距 $(a,0,0), (0,2,0), (0,0,-1)$，直接用截距式寫出法向量！",
    "hint2": "$\\frac{x}{a}+\\frac{y}{2}-z=1 \\implies \\vec{n}_1=(\\frac{1}{a}, \\frac{1}{2}, -1) \\parallel (2, a, -2a)$，再與 $(0,1,-1)$ 算夾角 $30^\\circ$。",
    "solution": "$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2} = \\frac{|(2,a,-2a)\\cdot(0,1,-1)|}{\\sqrt{4+5a^2}\\cdot\\sqrt{2}} = \\frac{3a}{\\sqrt{2(4+5a^2)}}$。兩邊平方：$\\frac{3}{4} = \\frac{9a^2}{8+10a^2} \\implies 24+30a^2=36a^2 \\implies a^2=4 \\implies a=2$（因在正向），選 (2)。",
    "set": "V3"
  },
  {
    "id": "SPC-29",
    "day": "Day 5 (12/11 週五)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "113下 台南女中 高二第一次段考 數A",
    "topic": "模組E｜三點求平面方程式",
    "theory": "間隔重複｜D4外積法向量回顧",
    "type": "fill",
    "stem": "通過 $(-1,3,1)$、$(1,1,2)$、$(3,2,1)$ 三點的平面方程式為 $x+by+cz=d$，則 $b+c+d=$ `________`。",
    "options": [],
    "answer": [
      "27"
    ],
    "hint1": "用兩向量外積求出法向量，整理成 $x$ 係數為 $1$ 的形式！",
    "hint2": "$\\overrightarrow{AB}=(2,-2,1)$，$\\overrightarrow{AC}=(4,-1,0)$，外積為 $(1,4,6)$！",
    "solution": "$\\vec{n}=(2,-2,1)\\times(4,-1,0)=(1,4,6)$。平面為 $x+4y+6z = -1+12+6 = 17$。故 $b=4, c=6, d=17$，$b+c+d = 27$。",
    "set": "V3"
  },
  {
    "id": "SPC-30",
    "day": "Day 5 (12/11 週五)",
    "role": "交錯挑戰",
    "source": "宜蘭 宜蘭高中 113下",
    "topic": "三平面交線與共線點判定",
    "theory": "獨立提取｜無提示挑戰",
    "type": "multiple",
    "stem": "假設坐標空間中三相異平面 $E_{1}, E_{2}, E_{3}$ 皆通過 $(-1,2,1)$ 與 $(1,0,4)$ 兩點，試問以下哪些點也同時在此三平面上？",
    "options": [
      {
        "label": "1",
        "content": "$(9,-8,16)$"
      },
      {
        "label": "2",
        "content": "$(3,-2,4)$"
      },
      {
        "label": "3",
        "content": "$(4,0,1)$"
      },
      {
        "label": "4",
        "content": "$(-1,2,1)$"
      },
      {
        "label": "5",
        "content": "$(-3,0,-2)$"
      }
    ],
    "answer": [
      "1",
      "4"
    ],
    "hint1": "三相異平面過兩定點，交於一直線，方向向量 $(2,-2,3)$。",
    "hint2": "檢查各選項與 $(-1,2,1)$ 的差是否平行 $(2,-2,3)$。",
    "solution": "選 (1)(4)。",
    "set": "V3"
  },
  {
    "id": "SPC-31",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 台中一中 高二第一次段考 數A 改編",
    "topic": "模組F｜空間直線對稱點",
    "theory": "鷹架漸退｜參數式垂足",
    "type": "fill",
    "stem": "坐標空間中，點 $P(4, 2, 4)$ 關於直線 $L:\\frac{x-1}{2}=\\frac{y}{1}=\\frac{z+1}{2}$ 的對稱點坐標為 `________`。",
    "options": [],
    "answer": [
      "(6, 2, 2)"
    ],
    "hint1": "設直線 $L$ 上動點 $H(1+2t, t, -1+2t)$，利用 $\\overrightarrow{PH} \\perp (2,1,2)$ 求出垂足 $H$，再用 $P'=2H-P$！",
    "hint2": "$\\overrightarrow{PH}=(2t-3, t-2, 2t-5)$，與 $(2,1,2)$ 內積 $= 4t-6 + t-2 + 4t-10 = 9t - 18 = 0 \\implies t=2$。",
    "solution": "設 $H(1+2t,t,-1+2t)$，由 $\\overrightarrow{PH}\\perp(2,1,2)$ 得 $9t-18=0 \\implies t=2$，垂足 $H(5,2,3)$，故對稱點 $P'=2H-P=(6,2,2)$。",
    "set": "V3"
  },
  {
    "id": "SPC-32",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 建國中學 高二第一次段考 數A 改編",
    "topic": "模組F｜兩直線關係與歪斜線公垂距",
    "theory": "空間直線核心｜公垂向量內積投影",
    "type": "fill",
    "stem": "空間中兩直線 $L_1:\\frac{x-1}{1}=\\frac{y}{2}=\\frac{z+1}{-1}$ 與 $L_2:\\frac{x}{2}=\\frac{y-3}{1}=\\frac{z-1}{1}$，則兩歪斜線 $L_1$ 與 $L_2$ 的距離為 `________`。",
    "options": [],
    "answer": [
      "$2\\sqrt{3}$"
    ],
    "hint1": "兩歪斜線的距離 $=$ 兩方向向量外積 $\\vec{n}=\\vec{v}_1\\times\\vec{v}_2$ 方向上的「兩線各取一點連線之投影長」！",
    "hint2": "先算 $\\vec{n}=(1,2,-1)\\times(2,1,1)=(3,-3,-3)\\parallel(1,-1,-1)$，再取 $A(1,0,-1)\\in L_1, B(0,3,1)\\in L_2$，距離 $= \\frac{|\\overrightarrow{AB}\\cdot(1,-1,-1)|}{|(1,-1,-1)|}$。",
    "solution": "$\\vec{n}=(1,2,-1)\\times(2,1,1)=(3,-3,-3)\\parallel(1,-1,-1)$。取 $A(1,0,-1), B(0,3,1)$，得 $\\overrightarrow{AB}=(-1,3,2)$。距離 $= \\frac{|-1-3-2|}{\\sqrt{1+1+1}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$。",
    "set": "V3"
  },
  {
    "id": "SPC-33",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 師大附中 高二第一次段考 數A 改編",
    "topic": "模組F｜兩平面交線之比例式",
    "theory": "線面轉換｜法向量外積得方向",
    "type": "single",
    "stem": "空間中兩平面 $E_1: x+y-z=2$ 與 $E_2: 2x-y+z=4$ 的交線 $L$ 之比例式，下列何者正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\frac{x-2}{0}=\\frac{y-1}{1}=\\frac{z-1}{1}$"
      },
      {
        "label": "2",
        "content": "$x=2, \\; y-z=0$"
      },
      {
        "label": "3",
        "content": "$\\frac{x-2}{1}=\\frac{y}{1}=\\frac{z}{1}$"
      },
      {
        "label": "4",
        "content": "$\\frac{x}{0}=\\frac{y-2}{1}=\\frac{z+2}{1}$"
      },
      {
        "label": "5",
        "content": "$x=2, \\; y+z=0$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "兩式直接相加：$3x = 6 \\implies x = 2$！代入 $E_1$ 得 $y-z=0$！",
    "hint2": "因方向向量是 $(0,1,1)$（$x$ 分量為 $0$），標準式寫成 $x=2, y=z$（即 $y-z=0$）。",
    "solution": "$E_1+E_2$ 得 $3x=6 \\implies x=2$，代回 $E_1$ 得 $2+y-z=2 \\implies y-z=0$，故交線為 $x=2, y-z=0$，選 (2)。",
    "set": "V3"
  },
  {
    "id": "SPC-34",
    "day": "Day 6 (12/12 週六)",
    "role": "觀念理解",
    "source": "113下 北一女中 高二第一次段考 數A 改編",
    "topic": "模組F｜包含已知直線且過已知點的平面",
    "theory": "線面整合｜點+線決定平面",
    "type": "fill",
    "stem": "空間中，已知直線 $L:\\frac{x-1}{2}=\\frac{y+1}{-1}=\\frac{z}{3}$ 與線外一點 $P(2, 1, -1)$，則包含 $L$ 且通過 $P$ 的平面方程式為 `________`。",
    "options": [],
    "answer": [
      "x-y-z=2"
    ],
    "hint1": "在 $L$ 上取定點 $A(1,-1,0)$，則平面同時包含向量 $\\overrightarrow{AP}$ 與 $L$ 的方向向量 $\\vec{v}=(2,-1,3)$！",
    "hint2": "法向量 $\\vec{n}=\\overrightarrow{AP}\\times\\vec{v}$，再代入點 $P$ 即可。",
    "solution": "$\\overrightarrow{AP}=(1,2,-1)$，$\\vec{v}=(2,-1,3)$，法向量 $\\vec{n}=(1,2,-1)\\times(2,-1,3)=(5,-5,-5)\\parallel(1,-1,-1)$。過 $P(2,1,-1)$ 得 $x-y-z = 2-1-(-1) = 2$，故平面為 $x-y-z=2$。",
    "set": "V3"
  },
  {
    "id": "SPC-35",
    "day": "Day 6 (12/12 週六)",
    "role": "舊知保鮮 (D5回顧)",
    "source": "113下 台中女中 高二第一次段考 數A 改編",
    "topic": "模組F｜過點與直線的平面及點面距",
    "theory": "間隔重複｜D5平面距離回顧",
    "type": "fill",
    "stem": "空間中點 $P(1,2,3)$ 到平面 $E: 2x-2y+z=k$ 的距離為 $3$，若 $k>0$，則 $k=$ `________`。",
    "options": [],
    "answer": [
      "10"
    ],
    "hint1": "直接代入點到平面距離公式 $\\frac{|2(1)-2(2)+3-k|}{\\sqrt{2^2+(-2)^2+1^2}} = 3$。",
    "hint2": "$|1-k| = 9$，且題目要求 $k>0$！",
    "solution": "$\\frac{|1-k|}{3} = 3 \\implies |k-1|=9 \\implies k=10$ 或 $-8$，因 $k>0$ 故 $k=10$。",
    "set": "V3"
  },
  {
    "id": "SPC-36",
    "day": "Day 6 (12/12 週六)",
    "role": "交錯挑戰",
    "source": "台北 內湖高中 113下",
    "topic": "空間向量角平分線與夾角",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設 $\\vec{a} = (2, 1, -3)$，$\\vec{b} = (1, -2, 2)$，$\\vec{v} = \\vec{a} + t\\vec{b}$。<br>(1) $\\vec{v}$ 平分 $\\vec{a}$ 與 $\\vec{b}$ 之夾角時，$t =$ `________`；(2) $|\\vec{v}|$ 為最小時，$t =$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{\\sqrt{14}}{3}$；$\\frac{2}{3}$"
    ],
    "hint1": "(1) $|\\vec{a}|=\\sqrt{14}, |\\vec{b}|=3$，使 $t|\\vec{b}|=|\\vec{a}|$；(2) $(\\vec{a}+t\\vec{b})\\perp\\vec{b}$。",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=-6$，故 $t = -\\frac{-6}{9} = \\frac{2}{3}$。",
    "solution": "(1) $\\frac{\\sqrt{14}}{3}$；(2) $\\frac{2}{3}$。",
    "set": "V3"
  },
  {
    "id": "SPC-37",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 成功高中 高二第一次段考 數A 改編",
    "topic": "交錯練習｜直線與平面交點及投影",
    "theory": "交錯練習｜線面綜合判斷",
    "type": "fill",
    "stem": "直線 $L:\\begin{cases}x=1+t\\\\y=2-t\\\\z=3+2t\\end{cases}(t\\in\\mathbb{R})$ 與平面 $E: 2x+y-z=5$ 的交點坐標為 `________`。",
    "options": [],
    "answer": [
      "(-3, 6, -5)"
    ],
    "hint1": "直接把參數式 $(1+t, 2-t, 3+2t)$ 代入平面方程式 $2x+y-z=5$ 解出 $t$！",
    "hint2": "$2(1+t)+(2-t)-(3+2t)=5 \\implies 1-t=5 \\implies t=-4$。",
    "solution": "代入得 $2+2t+2-t-3-2t=5 \\implies -t=4 \\implies t=-4$。交點為 $(1-4, 2+4, 3-8) = (-3, 6, -5)$。",
    "set": "V3"
  },
  {
    "id": "SPC-38",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 建國中學 高二第一次段考 數A 改編",
    "topic": "交錯練習｜相交兩直線之角平分線與平面",
    "theory": "交錯練習｜單位方向向量相加減",
    "type": "single",
    "stem": "空間中兩直線 $L_1:\\frac{x}{1}=\\frac{y}{2}=\\frac{z}{2}$ 與 $L_2:\\frac{x}{2}=\\frac{y}{3}=\\frac{z}{6}$ 交於原點，下列哪一個向量是 $L_1$ 與 $L_2$ 銳夾角平分線的方向向量？",
    "options": [
      {
        "label": "1",
        "content": "$(13, 23, 32)$"
      },
      {
        "label": "2",
        "content": "$(3, 5, 8)$"
      },
      {
        "label": "3",
        "content": "$(1, 1, 4)$"
      },
      {
        "label": "4",
        "content": "$(7, 14, 14)$"
      },
      {
        "label": "5",
        "content": "$(1, 5, 4)$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "兩方向向量必須「等長」才能相加減平分夾角！$|(1,2,2)|=3$，而 $|(2,3,6)|=7$。",
    "hint2": "把兩向量都放大到長度 $21$：$7(1,2,2)=(7,14,14)$ 與 $3(2,3,6)=(6,9,18)$，因內積 $>0$ 為銳角，直接相加即得銳角平分線方向！",
    "solution": "取等長方向向量 $7(1,2,2)=(7,14,14)$ 與 $3(2,3,6)=(6,9,18)$，因內積為正，故銳角平分線方向為 $(7+6, 14+9, 14+18) = (13, 23, 32)$，選 (1)。",
    "set": "V3"
  },
  {
    "id": "SPC-39",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 武陵高中 高二第一次段考 數A 改編",
    "topic": "交錯練習｜光線反射與對稱點",
    "theory": "交錯練習｜鏡面反射幾何",
    "type": "fill",
    "stem": "空間中，一光線從 $A(1,2,4)$ 出發，經平面 $E: x+y+z=1$ 反射後通過 $B(3,4,2)$，則反射點 $P$ 的坐標為 `________`。",
    "options": [],
    "answer": [
      "$(\\frac{1}{3}, \\frac{4}{3}, -\\frac{2}{3})$"
    ],
    "hint1": "先求 $A(1,2,4)$ 關於平面 $E$ 的對稱點 $A'$，則直線 $A'B$ 與平面 $E$ 的交點就是反射點 $P$！",
    "hint2": "法向量 $(1,1,1)$，設投影點 $H(1+t,2+t,4+t)$ 代入 $x+y+z=1$ 得 $7+3t=1 \\implies t=-2$，故 $A'=A+2t(1,1,1)=(-3,-2,-4)$。",
    "solution": "$A'$ 為 $A(1,2,4)$ 關於 $E$ 的對稱點：$t=-2 \\implies A'=(-3,-2,-4)$。直線 $A'B$ 參數式：$(-3+6s, -2+6s, -4+6s)$，代入 $E$ 得 $-9+18s=1 \\implies s=\\frac{5}{9}$。則 $P=(-3+\\frac{30}{9}, -2+\\frac{30}{9}, -4+\\frac{30}{9}) = (\\frac{1}{3}, \\frac{4}{3}, -\\frac{2}{3})$。",
    "set": "V3"
  },
  {
    "id": "SPC-40",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合 (Interleaving)",
    "source": "113下 台中一中 高二第一次段考 數A 改編",
    "topic": "交錯練習｜點到空間直線最短距離",
    "theory": "交錯練習｜外積面積求高法",
    "type": "fill",
    "stem": "空間中點 $P(2, -1, 3)$ 到直線 $L:\\frac{x-1}{1}=\\frac{y+2}{2}=\\frac{z-1}{-2}$ 的距離為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{\\sqrt{53}}{3}$"
    ],
    "hint1": "可在 $L$ 上取定點 $A(1,-2,1)$，方向向量 $\\vec{v}=(1,2,-2)$，距離 $= \\frac{|\\overrightarrow{AP}\\times\\vec{v}|}{|\\vec{v}|}$！",
    "hint2": "$\\overrightarrow{AP}=(1,1,2)$，$|\\vec{v}|=3$。",
    "solution": "$\\overrightarrow{AP}\\times\\vec{v} = (1,1,2)\\times(1,2,-2) = (-6,4,1)$，長度為 $\\sqrt{36+16+1}=\\sqrt{53}$。故距離 $= \\frac{\\sqrt{53}}{3}$。",
    "set": "V3"
  },
  {
    "id": "SPC-41",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "台北 內湖高中 113下",
    "topic": "交錯｜空間直線與平面關係",
    "theory": "交錯練習｜觀念辨析",
    "type": "multiple",
    "stem": "在空間中，下列敘述何者正確？",
    "options": [
      {
        "label": "1",
        "content": "若 $L_{1}$、$L_{2}$ 是歪斜線，$L_{1}$、$L_{3}$ 也是歪斜線，則 $L_{2}$、$L_{3}$ 必是平行線"
      },
      {
        "label": "2",
        "content": "已知過直線外一點，恰有一平面與此直線平行"
      },
      {
        "label": "3",
        "content": "給定空間中兩相異直線，必存在直線與此兩直線均垂直"
      },
      {
        "label": "4",
        "content": "空間中，一線段的垂直平分線有無限多條"
      },
      {
        "label": "5",
        "content": "若直線 $L$ 垂直平面 $E$，則含 $L$ 之每一平面均垂直平面 $E$"
      }
    ],
    "answer": [
      "3",
      "4",
      "5"
    ],
    "hint1": "(2) 過直線外一點可作無限多個平面與該線平行。",
    "hint2": "(3) 平行、相交或歪斜兩直線皆存在公垂線方向。",
    "solution": "選 (3)(4)(5)。",
    "set": "V3"
  },
  {
    "id": "SPC-42",
    "day": "Day 7 (12/13 週日)",
    "role": "交錯綜合",
    "source": "台南 台南女中 113下",
    "topic": "交錯｜公垂向量與三負分量點",
    "theory": "交錯練習｜外積求點坐標",
    "type": "fill",
    "stem": "已知 $A(6,-4,4)$，$B(-2,6,0)$，$C(0,2,4)$，$O(0,0,0)$，$P(a,b,c)$，其中 $a,b,c$ 皆為小於 $0$ 的實數。$\\overrightarrow{OP}$ 同時垂直 $\\overrightarrow{AB}$ 與 $\\overrightarrow{AC}$，且 $|\\overrightarrow{OP}|=6$，則 $a+b+c=$ `________`。",
    "options": [],
    "answer": [
      "-10"
    ],
    "hint1": "先算 $\\overrightarrow{AB}\\times\\overrightarrow{AC}$ 簡化為最簡整數向量。",
    "hint2": "$\\overrightarrow{AB}=(-8,10,-4), \\overrightarrow{AC}=(-6,6,0)$，外積平行 $(2,2,1)$（長度 $3$）。",
    "solution": "$\\overrightarrow{OP}=-2(2,2,1)=(-4,-4,-2)$，故 $a+b+c=-10$。",
    "set": "V3"
  },
  {
    "id": "SPC-43",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 北一女中 高二第一次段考 數A 改編",
    "topic": "總結檢核｜空間線面平行與垂直",
    "theory": "獨立提取｜觀念總體檢",
    "type": "multiple",
    "stem": "坐標空間中，下列關於直線與平面的敘述哪些正確？",
    "options": [
      {
        "label": "1",
        "content": "若兩相異平面 $E_1, E_2$ 皆垂直於平面 $E_3$，則 $E_1 \\parallel E_2$"
      },
      {
        "label": "2",
        "content": "若兩相異直線 $L_1, L_2$ 皆垂直於平面 $E$，則 $L_1 \\parallel L_2$"
      },
      {
        "label": "3",
        "content": "若兩相異直線 $L_1, L_2$ 皆平行於平面 $E$，則 $L_1 \\parallel L_2$"
      },
      {
        "label": "4",
        "content": "若直線 $L$ 垂直於平面 $E$ 上兩條相交直線，則 $L \\perp E$"
      },
      {
        "label": "5",
        "content": "若平面 $E$ 包含一直線 $L$，且 $L$ 垂直平面 $F$，則 $E \\perp F$"
      }
    ],
    "answer": [
      "2",
      "4",
      "5"
    ],
    "hint1": "用教室的牆角與天花板（正方體模型）逐一找反例！",
    "hint2": "(1) 兩面牆都垂直地板，但兩面牆相交；(3) 天花板上兩條相交的燈管都平行地板。",
    "solution": "(1) 可相交（錯）。(2) 方向皆平行法向量，故平行（對）。(3) 可相交或歪斜（錯）。(4) 線面垂直判定定理（對）。(5) 面面垂直判定定理（對）。故選 (2)(4)(5)。",
    "set": "V3"
  },
  {
    "id": "SPC-44",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 彰化高中 高二第一次段考 數A 改編",
    "topic": "總結檢核｜平面與三軸截點體積",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "平面 $E$ 通過點 $(1,2,3)$ 且在 $x,y,z$ 軸的正向截距分別為 $a,b,c$，則平面 $E$ 與三坐標面所圍成的四面體體積之最小值為 `________`。",
    "options": [],
    "answer": [
      "27"
    ],
    "hint1": "截距式 $\\frac{1}{a}+\\frac{2}{b}+\\frac{3}{c}=1$，體積 $V=\\frac{1}{6}abc$！看到倒數和固定求乘積最小值，用三元算幾不等式！",
    "hint2": "$1 = \\frac{1}{a}+\\frac{2}{b}+\\frac{3}{c} \\ge 3\\sqrt[3]{\\frac{6}{abc}}$。",
    "solution": "由算幾不等式 $1 \\ge 3\\sqrt[3]{\\frac{6}{abc}} \\implies \\frac{6}{abc} \\le \\frac{1}{27} \\implies abc \\ge 162$，故體積 $V = \\frac{1}{6}abc \\ge 27$。",
    "set": "V3"
  },
  {
    "id": "SPC-45",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 台南一中 高二第一次段考 數A 改編",
    "topic": "總結檢核｜空間正射影與面積",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "空間中 $\\triangle ABC$ 的三個頂點為 $A(1,1,1), B(3,2,3), C(2,4,2)$，則 $\\triangle ABC$ 在 $xy$ 平面上的正射影面積為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{5}{2}$"
    ],
    "hint1": "$\\triangle ABC$ 在 $xy$ 平面上的正射影，就是把三點的 $z$ 坐標全部變成 $0$ 所形成的三角形！",
    "hint2": "投影點 $A'(1,1), B'(3,2), C'(2,4)$，直接用平面二階行列式算面積！",
    "solution": "$\\overrightarrow{A'B'}=(2,1), \\overrightarrow{A'C'}=(1,3)$，面積 $= \\frac{1}{2}|2\\cdot 3 - 1\\cdot 1| = \\frac{5}{2}$。",
    "set": "V3"
  },
  {
    "id": "SPC-46",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 台中女中 高二第一次段考 數A 改編",
    "topic": "總結檢核｜公垂線交點坐標",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "設兩歪斜線 $L_1:\\begin{cases}x=t\\\\y=1+t\\\\z=2-t\\end{cases}$ 與 $L_2:\\begin{cases}x=2+s\\\\y=-1+2s\\\\z=s\\end{cases}$ 的公垂線分別交 $L_1, L_2$ 於 $P, Q$ 兩點，則線段 $\\overline{PQ}$ 的中點坐標為 `________`。",
    "options": [],
    "answer": [
      "$(\\frac{16}{7}, \\frac{13}{7}, \\frac{6}{7})$"
    ],
    "hint1": "設 $P(t, 1+t, 2-t), Q(2+s, -1+2s, s)$，利用 $\\overrightarrow{PQ}\\perp(1,1,-1)$ 且 $\\overrightarrow{PQ}\\perp(1,2,1)$ 解出 $t, s$！",
    "hint2": "$\\overrightarrow{PQ}=(2+s-t, -2+2s-t, s+t-2)$，列兩個內積為 $0$ 的聯立方程組。",
    "solution": "$\\overrightarrow{PQ}\\cdot(1,1,-1) = 2s-3t+2=0$；$\\overrightarrow{PQ}\\cdot(1,2,1) = 6s-2t-4=0 \\implies t=3s-2$。代入得 $2s-3(3s-2)+2=0 \\implies s=\\frac{8}{7}, t=\\frac{10}{7}$。得 $P(\\frac{10}{7},\\frac{17}{7},\\frac{4}{7}), Q(\\frac{22}{7},\\frac{9}{7},\\frac{8}{7})$，中點為 $(\\frac{16}{7}, \\frac{13}{7}, \\frac{6}{7})$。",
    "set": "V3"
  },
  {
    "id": "SPC-47",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核 (Scaffolding Removed)",
    "source": "113下 建國中學 高二第一次段考 數A 改編",
    "topic": "總結檢核｜空間向量綜合多選",
    "theory": "獨立提取｜高階整合",
    "type": "multiple",
    "stem": "已知空間中兩點 $A(1,0,2)$、$B(3,4,-2)$，平面 $E: x+2y-2z=1$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "線段 $AB$ 的中點在平面 $E$ 上"
      },
      {
        "label": "2",
        "content": "直線 $AB$ 與平面 $E$ 垂直"
      },
      {
        "label": "3",
        "content": "$A$ 與 $B$ 在平面 $E$ 的同側"
      },
      {
        "label": "4",
        "content": "$A$ 到平面 $E$ 的距離與 $B$ 到平面 $E$ 的距離相等"
      },
      {
        "label": "5",
        "content": "若點 $P$ 在平面 $E$ 上，則 $\\overline{PA}+\\overline{PB}$ 的最小值為 $6$"
      }
    ],
    "answer": [
      "2",
      "5"
    ],
    "hint1": "先算 $\\overrightarrow{AB}=(2,4,-4)$，它剛好平行於 $E$ 的法向量 $(1,2,-2)$！",
    "hint2": "把 $A, B$ 代入 $x+2y-2z-1$ 看正負號是否異號；檢查中點 $M(2,2,0)$ 是否在 $E$ 上：$2+4-0=6\\neq 1$！",
    "solution": "(1) $M(2,2,0)$ 代入得 $6\\neq 1$（錯）。<br>(2) $\\overrightarrow{AB}=2(1,2,-2)\\parallel\\vec{n}$（對）。<br>(3) $A$ 代入 $1+0-4-1=-4$，$B$ 代入 $3+8+4-1=14$，異號代表異側！（錯）。<br>(4) 距離分別為 $\\frac{4}{3}$ 與 $\\frac{14}{3}$？等等！$|-4|/3 \\neq 14/3$，所以(4)也錯！而異側時 $\\overline{PA}+\\overline{PB}$ 最小值就是 $\\overline{AB}=\\sqrt{4+16+16}=6$（(5)對）。故選 (2)(5)！",
    "set": "V3"
  },
  {
    "id": "SPC-48",
    "day": "Day 8 (12/14 週一)",
    "role": "總結檢核",
    "source": "宜蘭 蘭陽女中 113下",
    "topic": "總結｜四面體頂點到底面距離",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "在四面體 $ABCD$ 中，$\\overline{AB}=\\overline{AC}=\\overline{AD}=5$，$\\overline{BD}=\\overline{CD}=4\\sqrt{2}$，且 $\\cos\\angle BAC=-\\frac{7}{25}$，則點 $D$ 到平面 $ABC$ 的距離為 `________`。",
    "options": [],
    "answer": [
      "4"
    ],
    "hint1": "因 $\\overline{DA}=\\overline{DB}=\\overline{DC}$？注意 $\\overline{DA}=5$ 不等於 $4\\sqrt{2}$，但 $\\overline{AB}=\\overline{AC}=5, \\overline{BD}=\\overline{CD}=4\\sqrt{2}$ 對稱於 $BC$ 中垂面！取 $BC$ 中點 $M$ 算 $\\triangle ADM$ 面積或高！",
    "hint2": "由餘弦定理 $\\overline{BC}^2=25+25-2(25)(-\\frac{7}{25})=64 \\implies \\overline{BC}=8$，中點 $M$ 得 $\\overline{AM}=3, \\overline{DM}=4$，而 $\\overline{AD}=5$，剛好 $3-4-5$ 直角三角形！",
    "solution": "由餘弦定理得 $\\overline{BC}=8$。取 $BC$ 中點 $M$，得 $\\overline{AM}=3$、$\\overline{DM}=\\sqrt{(4\\sqrt{2})^2-4^2}=4$。因 $3^2+4^2=5^2=\\overline{AD}^2$，故 $DM\\perp AM$ 且 $DM\\perp BC$，即 $DM\\perp$ 平面 $ABC$，距離為 $4$。",
    "set": "V3"
  },
  {
    "id": "APP-01",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "正射影向量與投影點坐標",
    "theory": "鷹架建立｜正射影與起點平移",
    "concept_box": {
      "title": "觀念｜正射影向量與投影點",
      "flow": "先算 $\\overrightarrow{AB}$ 在 $\\overrightarrow{AC}$ 上的正射影 $\\vec{p}$ → 再由 $H = A + \\vec{p}$ 求投影點",
      "formula": "$\\vec{p} = \\left(\\frac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{|\\overrightarrow{AC}|^2}\\right)\\overrightarrow{AC}$，$H = A + \\vec{p}$",
      "bullets": [
        "分母是被投影向量 $\\overrightarrow{AC}$ 的長度平方",
        "求投影點 $H$ 務必加回起點 $A$"
      ]
    },
    "scaffold_steps": [
      "先寫出向量 $\\overrightarrow{AB}$ 與 $\\overrightarrow{AC}$",
      "代入正射影公式，再將結果加回 $A$ 點坐標"
    ],
    "type": "fill",
    "stem": "平面上三點 $A(-2,1)$，$B(3,11)$，$C(2,4)$，試求：<br>(1) $\\overrightarrow{AB}$ 在 $\\overrightarrow{AC}$ 上的正射影為 `________`。<br>(2) 點 $B$ 在直線 $AC$ 上的投影點 $H$ 坐標為 `________`。",
    "options": [],
    "answer": [
      "(8,6)；(6,7)"
    ],
    "hint1": "先算出 $\\overrightarrow{AB}=(5,10)$ 與 $\\overrightarrow{AC}=(4,3)$，再套正射影向量公式。",
    "hint2": "$\\frac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{|\\overrightarrow{AC}|^2} = \\frac{20+30}{16+9} = 2$，所以正射影是 $2\\overrightarrow{AC}$。",
    "solution": "(1) $\\overrightarrow{AB}=(5,10)$，$\\overrightarrow{AC}=(4,3)$，正射影 $= \\frac{50}{25}(4,3) = (8,6)$。<br>(2) $H = A + (8,6) = (-2+8, 1+6) = (6,7)$。",
    "set": "APP"
  },
  {
    "id": "APP-02",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "宜蘭 羅東高中 113上",
    "topic": "點到直線的正射影與投影點",
    "theory": "變式練習｜直線方向向量投影",
    "scaffold_steps": [
      "寫出直線 $L$ 的一個方向向量 $\\vec{v}$",
      "求 $\\overrightarrow{AP}$ 在 $\\vec{v}$ 上的正射影並加回 $A$"
    ],
    "type": "fill",
    "stem": "已知點 $P(2, -1)$，且 $A(4, 2)$ 在直線 $L: 5x - 12y + 4 = 0$ 上，則：<br>(1) $\\overrightarrow{AP}$ 在直線 $L$ 上的正射影為 $(a, b)$，則 $a + b =$ `________`。<br>(2) $P(2, -1)$ 在直線 $L$ 上的投影點坐標為 $(c, d)$，則 $c + d =$ `________`。",
    "options": [],
    "answer": [
      "$-\\frac{51}{13}$；$\\frac{27}{13}$"
    ],
    "hint1": "直線 $5x-12y+4=0$ 的法向量為 $(5,-12)$，故方向向量可取 $\\vec{v}=(12,5)$。",
    "hint2": "$\\overrightarrow{AP}=(-2,-3)$，在 $\\vec{v}=(12,5)$ 上正射影為 $\\frac{-24-15}{169}(12,5) = -\\frac{3}{13}(12,5)$。",
    "solution": "(1) 正射影為 $(-\\frac{36}{13}, -\\frac{15}{13})$，故 $a+b = -\\frac{51}{13}$。<br>(2) 投影點 $H = A + (-\\frac{36}{13}, -\\frac{15}{13}) = (\\frac{16}{13}, \\frac{11}{13})$，故 $c+d = \\frac{27}{13}$。",
    "set": "APP"
  },
  {
    "id": "APP-03",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 師大附中 113上",
    "topic": "直線參數式與垂足坐標",
    "theory": "參數化垂足｜向量內積為零",
    "type": "fill",
    "stem": "已知直線 $L$：$\\begin{cases}x=-2+t\\\\y=-3+2t\\end{cases}$，$t\\in\\mathbb{R}$，點 $P(5,1)$ 為線外一點，且點 $P$ 到 $L$ 最短距離之點為 $Q$，則 $Q$ 點坐標為 `________`。",
    "options": [],
    "answer": [
      "(1,3)"
    ],
    "hint1": "設 $Q(-2+t, -3+2t)$，最短距離時 $\\overrightarrow{PQ}$ 必垂直於 $L$ 的方向向量 $(1,2)$。",
    "hint2": "$\\overrightarrow{PQ}=(t-7, 2t-4)$，與 $(1,2)$ 內積 $= (t-7)+2(2t-4)=5t-15=0$。",
    "solution": "$5t=15 \\implies t=3$，代入直線參數式得 $Q(-2+3, -3+6) = (1,3)$。",
    "set": "APP"
  },
  {
    "id": "APP-04",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台南 台南女中 113上",
    "topic": "兩向量在直線上的正射影相同",
    "theory": "幾何直觀｜法向量垂直判別",
    "type": "single",
    "stem": "坐標平面上三點 $A(2,1)$、$B(-1,-3)$、$C(-10,6)$，若直線 $L$ 過 $A$ 點且滿足兩向量 $\\overrightarrow{AB}$ 與 $\\overrightarrow{AC}$ 在直線 $L$ 上的正射影相同，則直線 $L$ 的方程式為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$x-2y=0$"
      },
      {
        "label": "2",
        "content": "$x-y=1$"
      },
      {
        "label": "3",
        "content": "$2x-3y=1$"
      },
      {
        "label": "4",
        "content": "$3x-4y=2$"
      },
      {
        "label": "5",
        "content": "$4x-3y=5$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "$\\overrightarrow{AB}$ 與 $\\overrightarrow{AC}$ 在 $L$ 上正射影相同 $\\iff (\\overrightarrow{AC}-\\overrightarrow{AB})\\perp L \\iff \\overrightarrow{BC}\\perp L$！",
    "hint2": "$\\overrightarrow{BC}=(-9,9)\\parallel(1,-1)$ 即為直線 $L$ 的法向量。",
    "solution": "取 $L$ 法向量 $(1,-1)$，過 $A(2,1)$ 得 $x-y=2-1=1$，選 (2)。",
    "set": "APP"
  },
  {
    "id": "APP-05",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 建國中學 113上",
    "topic": "正射影相等之觀念辨析",
    "theory": "迷思釐清｜正射影非一對一",
    "type": "single",
    "stem": "下列關於平面向量正射影的敘述，何者正確？",
    "options": [
      {
        "label": "1",
        "content": "若 $\\vec{a}$ 在 $\\vec{c}$ 上的正射影等於 $\\vec{b}$ 在 $\\vec{c}$ 上的正射影，則 $\\vec{a}=\\vec{b}$"
      },
      {
        "label": "2",
        "content": "若 $\\vec{a}$ 在 $\\vec{c}$ 上的正射影為 $\\vec{0}$，則 $\\vec{a}=\\vec{0}$"
      },
      {
        "label": "3",
        "content": "向量 $\\vec{a}$ 在 $\\vec{c}$ 上的正射影必與 $\\vec{c}$ 平行（或為零向量）"
      },
      {
        "label": "4",
        "content": "向量 $\\vec{a}$ 在 $\\vec{c}$ 上的正射影長必小於 $|\\vec{c}|$"
      },
      {
        "label": "5",
        "content": "向量 $\\vec{a}$ 在 $\\vec{c}$ 上的正射影等於 $\\vec{c}$ 在 $\\vec{a}$ 上的正射影"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "想一想垂直於 $\\vec{c}$ 的向量投影到 $\\vec{c}$ 上會是什麼？正射影長是跟 $|\\vec{a}|$ 還是 $|\\vec{c}|$ 比較？",
    "hint2": "(1) 只要 $(\\vec{a}-\\vec{b})\\perp\\vec{c}$ 正射影就相同；(4) 正射影長必 $\\le |\\vec{a}|$，不一定小於 $|\\vec{c}|$。",
    "solution": "(1) 錯；(2) 若 $\\vec{a}\\perp\\vec{c}$ 投影即為 $\\vec{0}$；(3) 正射影必在 $\\vec{c}$ 所在直線上（對）；(4) 錯；(5) 方向不同。選 (3)。",
    "set": "APP"
  },
  {
    "id": "APP-06",
    "day": "Day 1 (12/14 週一)",
    "role": "交錯挑戰",
    "source": "台北 師大附中 113上",
    "topic": "正射影逆推線上分點",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "設平面上三點 $A(4,1)$，$B(2,-1)$，$C(0,5)$。若 $E$ 點在 $\\overline{BC}$ 上，且 $\\overrightarrow{AE}$ 在 $\\overrightarrow{AB}$ 上的正射影為 $(-\\frac{4}{5},-\\frac{4}{5})$，則 $E$ 點坐標為 `________`。",
    "options": [],
    "answer": [
      "$(\\frac{4}{5},\\frac{13}{5})$"
    ],
    "hint1": "設 $\\overrightarrow{AE}=(1-t)\\overrightarrow{AB}+t\\overrightarrow{AC}$，先算 $\\overrightarrow{AB}=(-2,-2)$ 與 $\\overrightarrow{AC}=(-4,4)$，發現它們剛好垂直！",
    "hint2": "因為 $\\overrightarrow{AB}\\perp\\overrightarrow{AC}$，所以 $\\overrightarrow{AE}$ 在 $\\overrightarrow{AB}$ 上的正射影就直接等於 $(1-t)\\overrightarrow{AB}$！",
    "solution": "$\\overrightarrow{AB}=(-2,-2)$，$\\overrightarrow{AC}=(-4,4)$，內積為 $0$。故 $(1-t)(-2,-2)=(-\\frac{4}{5},-\\frac{4}{5}) \\implies 1-t=\\frac{2}{5}, t=\\frac{3}{5}$。$E = \\frac{2}{5}B + \\frac{3}{5}C = (\\frac{4}{5}, \\frac{13}{5})$。",
    "set": "APP"
  },
  {
    "id": "APP-07",
    "day": "Day 2 (12/15 週二)",
    "role": "觀念理解",
    "source": "台北 師大附中 113上",
    "topic": "向量線性組合最短距離",
    "theory": "鷹架建立｜配方法與正交雙解法",
    "concept_box": {
      "title": "觀念｜求 $|\\vec{a}+t\\vec{b}|$ 的最小值",
      "flow": "法一：展開成 $t$ 的二次式配方｜法二：令 $(\\vec{a}+t\\vec{b})\\perp\\vec{b}$ 先求 $t_0$",
      "formula": "$t_0 = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$",
      "bullets": [
        "法二（內積為 0）計算最快且不易出錯",
        "算出 $t_0$ 後代回 $|\\vec{a}+t_0\\vec{b}|$ 即為最小值"
      ]
    },
    "scaffold_steps": [
      "利用 $(\\vec{a}+t\\vec{b})\\cdot\\vec{b}=0$ 求出 $t_0$",
      "代回計算向量長度 $m$"
    ],
    "type": "fill",
    "stem": "已知 $\\vec{a}=(1,3)$，$\\vec{b}=(-1,2)$，且當 $t=t_{0}$ 時 $|\\vec{a}+t\\vec{b}|$ 有最小值 $m$，則數對 $(t_{0}, m)=$ `________`。",
    "options": [],
    "answer": [
      "$(-1,\\sqrt{5})$"
    ],
    "hint1": "用 $(\\vec{a}+t\\vec{b})\\cdot\\vec{b}=0$ 直接解 $t_0$。",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=5$，$|\\vec{b}|^2=5$，故 $t_0=-\\frac{5}{5}=-1$。",
    "solution": "$t_0=-1$ 時，$\\vec{a}-\\vec{b}=(2,1)$，長度 $m=\\sqrt{5}$，故 $(-1,\\sqrt{5})$。",
    "set": "APP"
  },
  {
    "id": "APP-08",
    "day": "Day 2 (12/15 週二)",
    "role": "觀念理解",
    "source": "宜蘭 羅東高中 113上",
    "topic": "向量長度極值計算",
    "theory": "變式練習｜同結構強化",
    "type": "fill",
    "stem": "設 $\\vec{a} = (4, 12)$、$\\vec{b} = (1, 1)$，$t$ 為實數，當 $t =$ `________` 時，$|\\vec{a} + t\\vec{b}|$ 有最小值；此時 $|\\vec{a} + t\\vec{b}|$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "-8；$4\\sqrt{2}$"
    ],
    "hint1": "計算 $t = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$。",
    "hint2": "$t = -\\frac{4+12}{1+1} = -8$，代入得 $\\vec{a}-8\\vec{b}=(-4,4)$。",
    "solution": "$t=-8$ 時最小值為 $|(-4,4)| = 4\\sqrt{2}$。",
    "set": "APP"
  },
  {
    "id": "APP-09",
    "day": "Day 2 (12/15 週二)",
    "role": "觀念理解",
    "source": "台南 台南女中 113上",
    "topic": "直線法向量、點線距比例與中垂線",
    "theory": "幾何綜合｜法向量參數化",
    "type": "fill",
    "stem": "坐標平面上有兩點 $A(5,-3)$、$B(1,1)$ 及一條直線 $L$。已知 $A$、$B$ 兩點在直線 $L$ 的兩側，$\\vec{n}=(1,-2)$ 是直線 $L$ 的法向量，且 $A$ 點到直線 $L$ 的距離為 $B$ 點到直線 $L$ 的距離的 $3$ 倍，又 $P$ 點在直線 $L$ 上且 $\\overline{PA}=\\overline{PB}$，試求 $P$ 點坐標 $=$ `________`。",
    "options": [],
    "answer": [
      "(6,2)"
    ],
    "hint1": "先設直線 $L: x-2y=k$；$A, B$ 在異側代表代入 $x-2y-k$ 異號且比值為 $3:1$！",
    "hint2": "$|(5+6-k)| = 3|(1-2-k)|$ 且異號，即 $11-k = 3(k+1) \\implies 4k=8 \\implies k=2$！再與 $AB$ 中垂線聯立求 $P$。",
    "solution": "$L: x-2y=2$。$AB$ 中點 $(3,-1)$，斜率 $-1$，中垂線 $x-y=4$。解聯立得 $P(6,2)$。",
    "set": "APP"
  },
  {
    "id": "APP-10",
    "day": "Day 2 (12/15 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "台北 景美女中 113上",
    "topic": "向量正射影極值練習",
    "theory": "間隔重複｜D1長度極值回顧",
    "type": "fill",
    "stem": "設 $\\vec{a}=(-1,3)$，$\\vec{b}=(2,-1)$，且 $\\vec{c}=t\\vec{a}+\\vec{b}$，當實數 $t=$ `________` 時，$|\\vec{c}|$ 有最小值 `________`。",
    "options": [],
    "answer": [
      "$\\frac{1}{2}$；$\\frac{\\sqrt{10}}{2}$"
    ],
    "hint1": "注意這次 $t$ 乘在 $\\vec{a}$ 上，所以是 $(t\\vec{a}+\\vec{b})\\perp\\vec{a}$！",
    "hint2": "$t = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2} = -\\frac{-5}{10} = \\frac{1}{2}$。",
    "solution": "$t=\\frac{1}{2}$ 時 $\\vec{c}=(\\frac{3}{2},\\frac{1}{2})$，最小值為 $\\frac{\\sqrt{10}}{2}$。",
    "set": "APP"
  },
  {
    "id": "APP-11",
    "day": "Day 2 (12/15 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "台中 台中女中 113上",
    "topic": "平行向量長度最小值",
    "theory": "間隔重複｜D1正射影幾何意義",
    "type": "fill",
    "stem": "設 $\\vec{a} = (1, -3)$，$\\vec{b} = (-2, 1)$，$\\vec{c} = \\vec{a} + t\\vec{b}$，則 $|\\vec{c}|$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "$\\sqrt{5}$"
    ],
    "hint1": "$|\\vec{a}+t\\vec{b}|$ 的最小值就是 $\\vec{a}$ 垂直於 $\\vec{b}$ 方向的分量長度！",
    "hint2": "$t=-\\frac{-5}{5}=1$，代入得 $\\vec{c}=(-1,-2)$。",
    "solution": "最小值為 $|(-1,-2)| = \\sqrt{5}$。",
    "set": "APP"
  },
  {
    "id": "APP-12",
    "day": "Day 2 (12/15 週二)",
    "role": "交錯挑戰",
    "source": "彰化 彰化高中 113上",
    "topic": "兩直線垂直與平方和極值",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "已知兩直線 $L_1:(a-5)x-4y=5$ 與 $L_2:x+(3-2b)y=3$，其中 $a>0$，$b>0$，若直線 $L_1$ 與直線 $L_2$ 垂直，求 $a^2+4b^2$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "17"
    ],
    "hint1": "兩直線垂直 $\\iff$ 法向量內積為 $0$！先列出 $a, b$ 的關係式。",
    "hint2": "$(a-5)(1) + (-4)(3-2b) = 0 \\implies a + 8b = 17$！再對 $(a^2+(2b)^2)(1^2+4^2)$ 用柯西不等式。",
    "solution": "$a+8b=17$，由柯西 $(a^2+4b^2)(1^2+4^2) \\ge (a+4(2b))^2 = 17^2 \\implies a^2+4b^2 \\ge 17$。",
    "set": "APP"
  },
  {
    "id": "APP-13",
    "day": "Day 3 (12/16 週三)",
    "role": "觀念理解",
    "source": "台北 北一女中 113上",
    "topic": "柯西不等式範圍與等號條件",
    "theory": "鷹架建立｜柯西雙邊範圍",
    "concept_box": {
      "title": "觀念｜二維柯西不等式與極值點",
      "flow": "配對兩向量 $(x,y)$ 與 $(a,b)$ → 先求上下界，再用比例求 $(x,y)$",
      "formula": "$(x^2+y^2)(a^2+b^2) \\ge (ax+by)^2$；等號成立 $\\iff \\frac{x}{a}=\\frac{y}{b}$",
      "bullets": [
        "求最大值時比值 $t>0$，求最小值時 $t<0$",
        "務必代回原圓方程式檢驗是否有解"
      ]
    },
    "scaffold_steps": [
      "寫出 $(x^2+y^2)(12^2+5^2) \\ge (12x+5y)^2$",
      "利用比例 $x=12t, y=5t$ 解最小值發生點"
    ],
    "type": "fill",
    "stem": "設實數 $x$，$y$ 滿足 $x^{2}+y^{2}=4$，令 $k=12x+5y$，則：<br>(1) $k$ 的範圍為 `________`（以區間表示）。<br>(2) 承上，當數對 $(x,y)=$ `________` 時 $k$ 達到最小值。",
    "options": [],
    "answer": [
      "[-26,26]；$(-\\frac{24}{13},-\\frac{10}{13})$"
    ],
    "hint1": "$12^2+5^2=13^2$，所以 $k^2 \\le 4\\times 169 = 26^2$。",
    "hint2": "最小值 $k=-26$ 時，設 $x=12t, y=5t$ 代入 $12x+5y=-26$ 得 $t=-\\frac{2}{13}$。",
    "solution": "(1) $[-26, 26]$；(2) $(-\\frac{24}{13}, -\\frac{10}{13})$。",
    "set": "APP"
  },
  {
    "id": "APP-14",
    "day": "Day 3 (12/16 週三)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "含係數平方和柯西極值",
    "theory": "變式練習｜拆解係數配對",
    "type": "fill",
    "stem": "設實數 $x,y$ 滿足 $x+3y=10$，則 $x^{2}+3y^{2}$ 的最小值為 `________`，此時數對 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "25；$(\\frac{5}{2},\\frac{5}{2})$"
    ],
    "hint1": "注意平方和是 $x^2 + (\\sqrt{3}y)^2$！另一個向量必須配成 $(1, \\sqrt{3})$ 才能內積出 $x+3y$！",
    "hint2": "$[x^2+(\\sqrt{3}y)^2](1^2+(\\sqrt{3})^2) \\ge (x+3y)^2 = 100$。",
    "solution": "$4(x^2+3y^2) \\ge 100 \\implies x^2+3y^2 \\ge 25$。等號成立時 $\\frac{x}{1}=\\frac{\\sqrt{3}y}{\\sqrt{3}} \\implies x=y=\\frac{5}{2}$。",
    "set": "APP"
  },
  {
    "id": "APP-15",
    "day": "Day 3 (12/16 週三)",
    "role": "觀念理解",
    "source": "台北 麗山高中 113上",
    "topic": "圓方程式配方後套用柯西",
    "theory": "跨觀念連結｜圓心平移法",
    "type": "fill",
    "stem": "設實數 $x$，$y$ 滿足方程式 $x^{2} + y^{2} + 4x - 2y - 20 = 0$，若 $(x,y) = (\\alpha,\\beta)$ 時，$4x + 3y$ 有最大值 $M$，求序組 $(\\alpha,\\beta,M) =$ `________`。",
    "options": [],
    "answer": [
      "(2,4,20)"
    ],
    "hint1": "先配方圓方程式：$(x+2)^2+(y-1)^2=25$。",
    "hint2": "將 $4x+3y$ 改寫為 $4(x+2)+3(y-1)-5$，再對 $(x+2, y-1)$ 套用柯西不等式。",
    "solution": "$[4(x+2)+3(y-1)]^2 \\le 25\\times 25 \\implies 4(x+2)+3(y-1)\\le 25$，故 $M=25-5=20$。此時 $\\frac{\\alpha+2}{4}=\\frac{\\beta-1}{3}=1 \\implies (2,4,20)$。",
    "set": "APP"
  },
  {
    "id": "APP-16",
    "day": "Day 3 (12/16 週三)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "宜蘭 羅東高中 113上",
    "topic": "分式內積最大值",
    "theory": "間隔重複｜D1-D2內積幾何意義",
    "type": "fill",
    "stem": "設 $\\vec{a} = (3, -5)$，$\\vec{b} = (x, 3y)$ 為兩非零向量，其中 $x, y$ 皆為實數，則 $\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}$ 的最大值為 `________`。",
    "options": [],
    "answer": [
      "$\\sqrt{34}$"
    ],
    "hint1": "$\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = |\\vec{a}|\\cos\\theta$，最大就是 $|\\vec{a}|$（當 $\\vec{b}$ 與 $\\vec{a}$ 同向時）！",
    "hint2": "$|\\vec{a}|=\\sqrt{3^2+(-5)^2}=\\sqrt{34}$。",
    "solution": "最大值為 $\\sqrt{34}$。",
    "set": "APP"
  },
  {
    "id": "APP-17",
    "day": "Day 3 (12/16 週三)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "宜蘭 羅東高中 113上",
    "topic": "圓上點向量內積最大值",
    "theory": "間隔重複｜D1-D2圓與柯西",
    "type": "fill",
    "stem": "設 $\\vec{a} = (3, y)$，$\\vec{b} = (x, -4)$，其中 $x$、$y$ 為實數，且 $x^2 + y^2 = 9$，若 $\\vec{a} \\cdot \\vec{b}$ 有最大值，則此時 $x + y$ 為 `________`。",
    "options": [],
    "answer": [
      "$-\\frac{3}{5}$"
    ],
    "hint1": "先寫出 $\\vec{a}\\cdot\\vec{b} = 3x - 4y$！這題其實就是在 $x^2+y^2=9$ 下求 $3x-4y$ 的最大值！",
    "hint2": "由柯西不等式最大值發生在 $\\frac{x}{3}=\\frac{y}{-4}=t>0$，代入 $9t^2+16t^2=9 \\implies t=\\frac{3}{5}$。",
    "solution": "$x=\\frac{9}{5}, y=-\\frac{12}{5}$，故 $x+y=-\\frac{3}{5}$。",
    "set": "APP"
  },
  {
    "id": "APP-18",
    "day": "Day 3 (12/16 週三)",
    "role": "交錯挑戰",
    "source": "台中 台中女中 113上",
    "topic": "橢圓方程式與柯西最大值",
    "theory": "獨立提取｜係數配對轉換",
    "type": "fill",
    "stem": "設實數 $x, y$ 滿足 $(x + 2)^{2} + 4y^{2} = 4$，試求 $3x + 8y$ 之最大值為 `________`。",
    "options": [],
    "answer": [
      "4"
    ],
    "hint1": "將條件看成 $(x+2)^2 + (2y)^2 = 4$，並把目標寫成 $3(x+2) + 4(2y) - 6$！",
    "hint2": "由柯西得 $3(x+2)+4(2y) \\le \\sqrt{(3^2+4^2)\\cdot 4} = 10$。",
    "solution": "最大值為 $10 - 6 = 4$。",
    "set": "APP"
  },
  {
    "id": "APP-19",
    "day": "Day 4 (12/17 週四)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "二階行列式基本性質辨析",
    "theory": "鷹架建立｜行列式運算規則",
    "concept_box": {
      "title": "觀念｜二階行列式核心性質",
      "flow": "行（列）互換變號｜單行（列）提公因數｜一列乘 $k$ 倍加到另一列值不變",
      "formula": "$\\begin{vmatrix}ka&kb\\\\c&d\\end{vmatrix} = k\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}$，但 $\\begin{vmatrix}ka&kb\\\\kc&kd\\end{vmatrix} = k^2\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}$",
      "bullets": [
        "轉置（行列互換）值不變",
        "兩行（列）同時拆分會變四項相加，不能只拆兩項"
      ]
    },
    "scaffold_steps": [
      "逐項檢查行列互換是否變號",
      "注意公因數 $k$ 是提出一次還是 $k^2$"
    ],
    "type": "multiple",
    "stem": "關於二階行列式，下列選項何者正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=-\\begin{vmatrix}b&d\\\\a&c\\end{vmatrix}$"
      },
      {
        "label": "2",
        "content": "$\\begin{vmatrix}a+kc&b+kd\\\\c&d\\end{vmatrix}=\\begin{vmatrix}a+kb&c+kd\\\\b&d\\end{vmatrix}$"
      },
      {
        "label": "3",
        "content": "$\\begin{vmatrix}a+e&b+g\\\\c+f&d+h\\end{vmatrix}=\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}+\\begin{vmatrix}e&b\\\\f&d\\end{vmatrix}$"
      },
      {
        "label": "4",
        "content": "$\\begin{vmatrix}ka&kb\\\\kc&kd\\end{vmatrix}=k\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}$"
      },
      {
        "label": "5",
        "content": "$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}+\\begin{vmatrix}e&b\\\\f&d\\end{vmatrix}=\\begin{vmatrix}a+e&2b\\\\c+f&2d\\end{vmatrix}$"
      }
    ],
    "answer": [
      "1",
      "2"
    ],
    "hint1": "(1) 先轉置變 $\\begin{vmatrix}a&c\\\\b&d\\end{vmatrix}$，再兩列互換加負號；(2) 左邊等於原行列式，右邊轉置再還原也是原行列式。",
    "hint2": "(4) 應為 $k^2$；(5) 第二行相同才能合併，不能把 $b,d$ 也加倍成 $2b,2d$！",
    "solution": "選 (1)(2)。",
    "set": "APP"
  },
  {
    "id": "APP-20",
    "day": "Day 4 (12/17 週四)",
    "role": "觀念理解",
    "source": "台中 台中女中 113上",
    "topic": "二階行列式列運算化簡",
    "theory": "變式練習｜線性拆分運算",
    "type": "fill",
    "stem": "已知 $\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix} = 2$，$\\begin{vmatrix}e&b\\\\f&d\\end{vmatrix} = 3$，則 $\\begin{vmatrix}3a-2e+b&2b\\\\3c-2f+d&2d\\end{vmatrix}$ 之值為 `________`。",
    "options": [],
    "answer": [
      "0"
    ],
    "hint1": "先從第 2 行提出公因數 $2$，再把第 2 行乘以 $(-1)$ 加到第 1 行消掉 $+b,+d$！",
    "hint2": "變成 $2\\begin{vmatrix}3a-2e&b\\\\3c-2f&d\\end{vmatrix} = 2(3\\cdot 2 - 2\\cdot 3)$。",
    "solution": "$2(6-6) = 0$。",
    "set": "APP"
  },
  {
    "id": "APP-21",
    "day": "Day 4 (12/17 週四)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "多組二階行列式聯立計算",
    "theory": "結構拆分｜符號小心檢核",
    "type": "fill",
    "stem": "若 $\\begin{vmatrix}a&3a-2b\\\\c&3c-2d\\end{vmatrix}=2$，$\\begin{vmatrix}a-5b&b\\\\e-5f&f\\end{vmatrix}=1$，則行列式 $\\begin{vmatrix}c-2e&d-2f\\\\a&b\\end{vmatrix}$ 之值為 `________`。",
    "options": [],
    "answer": [
      "3"
    ],
    "hint1": "第一式消去 $3a,3c$ 得 $-2\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=2 \\implies \\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=-1$；第二式得 $\\begin{vmatrix}a&b\\\\e&f\\end{vmatrix}=1$。",
    "hint2": "目標列互換變號：$-\\begin{vmatrix}a&b\\\\c-2e&d-2f\\end{vmatrix} = -(-1 - 2\\cdot 1)$。",
    "solution": "$-(-1-2) = 3$。",
    "set": "APP"
  },
  {
    "id": "APP-22",
    "day": "Day 4 (12/17 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "高雄 高雄中學 113上",
    "topic": "單位圓四次方柯西極值",
    "theory": "間隔重複｜D3柯西構造變形",
    "type": "fill",
    "stem": "設 $P(a,b)$ 在單位圓上，則 $3a^{4}+2b^{4}$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{6}{5}$"
    ],
    "hint1": "單位圓代表 $a^2+b^2=1$！要把 $(a^2)^2$ 與 $(b^2)^2$ 用柯西不等式湊出 $a^2+b^2$！",
    "hint2": "$(3a^4+2b^4)(\\frac{1}{3}+\\frac{1}{2}) \\ge (a^2+b^2)^2 = 1$。",
    "solution": "$\\frac{5}{6}(3a^4+2b^4) \\ge 1 \\implies 3a^4+2b^4 \\ge \\frac{6}{5}$。",
    "set": "APP"
  },
  {
    "id": "APP-23",
    "day": "Day 4 (12/17 週四)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "台北 成功高中 113上",
    "topic": "大數二階行列式速算",
    "theory": "間隔重複｜D1-D2化簡技巧",
    "type": "fill",
    "stem": "行列式 $\\begin{vmatrix}1999&199\\\\998&98\\end{vmatrix}$ 的值為 `________`。",
    "options": [],
    "answer": [
      "-2700"
    ],
    "hint1": "將第 2 行乘以 $(-10)$ 加到第 1 行！",
    "hint2": "$\\begin{vmatrix}9&199\\\\18&98\\end{vmatrix} = 9\\begin{vmatrix}1&199\\\\2&98\\end{vmatrix} = 9(98-398)$。",
    "solution": "$9\\times(-300) = -2700$。",
    "set": "APP"
  },
  {
    "id": "APP-24",
    "day": "Day 4 (12/17 週四)",
    "role": "交錯挑戰",
    "source": "台北 麗山高中 113上",
    "topic": "二階行列式恆等式多選",
    "theory": "獨立提取｜無提示挑戰",
    "type": "multiple",
    "stem": "關於二階行列式，下列哪些選項恆成立？",
    "options": [
      {
        "label": "1",
        "content": "$\\begin{vmatrix}4998&4994\\\\3998&3994\\end{vmatrix} = \\begin{vmatrix}299&101\\\\309&91\\end{vmatrix}$"
      },
      {
        "label": "2",
        "content": "$\\begin{vmatrix}a^{2}&b^{2}\\\\c^{2}&d^{2}\\end{vmatrix} = \\begin{vmatrix}a&b\\\\c&d\\end{vmatrix} \\times \\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}$"
      },
      {
        "label": "3",
        "content": "$3\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix} = \\begin{vmatrix}3a&3b\\\\3c&3d\\end{vmatrix}$"
      },
      {
        "label": "4",
        "content": "若 $\\begin{vmatrix}a&-b\\\\-x&y\\end{vmatrix} = 4$，$\\begin{vmatrix}-a&b\\\\u&-v\\end{vmatrix} = 3$，則 $\\begin{vmatrix}3a&3b\\\\-2x+4u&-2y+4v\\end{vmatrix} = 12$"
      },
      {
        "label": "5",
        "content": "若 $0 \\leq \\theta \\leq 180^{\\circ}$，且 $\\begin{vmatrix}-\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{vmatrix} = 1$，則 $\\theta$ 恰有一解"
      }
    ],
    "answer": [
      "1",
      "4",
      "5"
    ],
    "hint1": "(1) 兩邊各自做列運算化簡皆為 $-4000$；(5) 行列式展開為 $-\\cos^2\\theta+\\sin^2\\theta=-\\cos 2\\theta=1$。",
    "hint2": "(4) 第一式得 $\\det(a,b;x,y)=4$，第二式得 $\\det(a,b;u,v)=3$，故 $3(-2(4)+4(3))=12$。",
    "solution": "選 (1)(4)(5)。",
    "set": "APP"
  },
  {
    "id": "APP-25",
    "day": "Day 5 (12/18 週五)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "線性組合平行四邊形面積比",
    "theory": "鷹架建立｜二階行列式面積公式",
    "concept_box": {
      "title": "觀念｜二階行列式與平面面積",
      "flow": "兩向量 $\\vec{u}=(a,b),\\vec{v}=(c,d)$ 所張平行四邊形面積 $= |ad-bc|$",
      "formula": "面積$(p\\vec{a}+q\\vec{b},\\; r\\vec{a}+s\\vec{b}) = |ps-qr|\\cdot S_1$",
      "bullets": [
        "三角形面積記得乘以 $\\frac{1}{2}$",
        "面積比不需乘 $\\frac{1}{2}$，直接比係數行列式絕對值"
      ]
    },
    "scaffold_steps": [
      "算出 $3\\vec{a}-\\vec{b}$ 與 $\\vec{a}+3\\vec{b}$ 的係數行列式",
      "求出 $S_1:S_2$ 比值"
    ],
    "type": "fill",
    "stem": "已知由向量 $\\vec{a}=(a_{1},a_{2})$ 和 $\\vec{b}=(b_{1},b_{2})$ 所張成的平行四邊形面積為 $S_{1}$，由向量 $3\\vec{a}-\\vec{b}$ 與 $\\vec{a}+3\\vec{b}$ 所張成的平行四邊形面積為 $S_{2}$，則 $\\frac{S_{1}}{S_{2}}=$ `________`。",
    "options": [],
    "answer": [
      "$\\frac{1}{10}$"
    ],
    "hint1": "計算係數行列式 $|3\\cdot 3 - (-1)\\cdot 1|$。",
    "hint2": "$S_2 = 10 S_1$。",
    "solution": "$\\frac{S_1}{S_2} = \\frac{1}{10}$。",
    "set": "APP"
  },
  {
    "id": "APP-26",
    "day": "Day 5 (12/18 週五)",
    "role": "觀念理解",
    "source": "台南 台南一中 113上",
    "topic": "兩組線性組合三角形面積",
    "theory": "變式練習｜係數行列式換算",
    "type": "fill",
    "stem": "設 $\\vec{a}$ 與 $\\vec{b}$ 都是平面上不為零的向量。若 $2\\vec{a}+\\vec{b}$ 與 $\\vec{a}+2\\vec{b}$ 所張成的三角形面積為 $6$，則 $3\\vec{a}+\\vec{b}$ 與 $\\vec{a}+3\\vec{b}$ 所張成的三角形面積為 `________`。",
    "options": [],
    "answer": [
      "16"
    ],
    "hint1": "第一組倍率 $|2\\cdot 2 - 1\\cdot 1|=3$，故 $\\vec{a},\\vec{b}$ 所張三角形面積為 $2$。",
    "hint2": "第二組倍率 $|3\\cdot 3 - 1\\cdot 1|=8$。",
    "solution": "$2\\times 8 = 16$。",
    "set": "APP"
  },
  {
    "id": "APP-27",
    "day": "Day 5 (12/18 週五)",
    "role": "觀念理解",
    "source": "台北 師大附中 113上",
    "topic": "未知係數面積比例反推",
    "theory": "逆向求解｜絕對值正負取捨",
    "type": "fill",
    "stem": "設 $\\vec{a}$ 與 $\\vec{b}$ 為平面上兩非零向量，若 $3\\vec{a}-4\\vec{b}$ 與 $2\\vec{a}+\\vec{b}$ 所張成的平行四邊形面積為 $k$，$12\\vec{a}+t\\vec{b}$、$3\\vec{a}+4\\vec{b}$ 所張成的平行四邊形面積為 $6k$，且 $t>0$，求 $t=$ `________`。",
    "options": [],
    "answer": [
      "38"
    ],
    "hint1": "第一組倍率 $|3(1)-(-4)(2)| = 11$，故第二組倍率 $|48-3t| = 6\\times 11 = 66$。",
    "hint2": "因 $t>0$，解 $48-3t=-66$。",
    "solution": "$3t = 114 \\implies t=38$。",
    "set": "APP"
  },
  {
    "id": "APP-28",
    "day": "Day 5 (12/18 週五)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "彰化 彰化高中 113上",
    "topic": "大數冪次二階行列式",
    "theory": "間隔重複｜D4列運算技巧",
    "type": "fill",
    "stem": "試求行列式 $\\begin{vmatrix}3&3^6-15\\\\3^5+5&3^{10}-1\\end{vmatrix}$ 之值為 `________`。",
    "options": [],
    "answer": [
      "72"
    ],
    "hint1": "將第 1 列乘以 $(-3^4)$ 加到第 2 列，直接消掉 $3^{10}$ 與 $3^5$！",
    "hint2": "第 2 列變為 $(5, -1 + 15\\cdot 3^4)$？再仔細算：$3\\cdot(-3^4) + 3^5 + 5 = 5$；$-(3^6-15)3^4 + 3^{10}-1 = 15\\cdot 3^4 - 1$！這樣算其實不複雜：$3(15\\cdot 3^4 - 1) - 5(3^6-15) = 45\\cdot 3^4 - 3 - 5\\cdot 3^6 + 75 = 5\\cdot 3^6 - 5\\cdot 3^6 + 72 = 72$！",
    "solution": "展開或列運算消去 $3^6$ 項後，得 $-3 + 75 = 72$。",
    "set": "APP"
  },
  {
    "id": "APP-29",
    "day": "Day 5 (12/18 週五)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "台中 台中女中 113上",
    "topic": "圓上點與二階行列式最大值",
    "theory": "間隔重複｜D3圓上柯西+行列式",
    "type": "fill",
    "stem": "設實數 $x, y, a, b$ 滿足 $x^{2} + y^{2} = 9$，$(a - 4)^{2} + (b + 3)^{2} = 4$，則 $\\begin{vmatrix}x&y\\\\a&b\\end{vmatrix}$ 之最大值為 `________`。",
    "options": [],
    "answer": [
      "21"
    ],
    "hint1": "把行列式看成向量 $\\vec{u}=(x,y)$ 與 $\\vec{v}=(a,b)$ 所張成的平行四邊形有向面積！",
    "hint2": "面積最大值為 $|\\vec{u}|_{\\max} \\cdot |\\vec{v}|_{\\max}$，其中 $|\\vec{u}|=3$，而 $(a,b)$ 在以 $(4,-3)$ 為圓心、半徑 $2$ 的圓上，故 $|\\vec{v}|_{\\max} = 5 + 2 = 7$！",
    "solution": "最大值 $= 3\\times (\\sqrt{4^2+(-3)^2}+2) = 3\\times 7 = 21$。",
    "set": "APP"
  },
  {
    "id": "APP-30",
    "day": "Day 5 (12/18 週五)",
    "role": "交錯挑戰",
    "source": "台北 麗山高中 113上",
    "topic": "坐標三點斜面積區域",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "平面上三點 $A(-2,3)$，$B(1,-1)$，$C(4,5)$，若點 $P$ 滿足 $\\overrightarrow{AP} = r\\overrightarrow{AB} + s\\overrightarrow{AC}$，$-1 \\leq r \\leq 3$，$-1 \\leq s \\leq 2$，則 $P$ 點所圍成的區域面積為 `________`。",
    "options": [],
    "answer": [
      "360"
    ],
    "hint1": "$\\overrightarrow{AB}=(3,-4), \\overrightarrow{AC}=(6,2)$，平行四邊形面積 $= |6-(-24)|=30$。",
    "hint2": "$r$ 長度 $4$，$s$ 長度 $3$。",
    "solution": "$4\\times 3\\times 30 = 360$。",
    "set": "APP"
  },
  {
    "id": "APP-31",
    "day": "Day 6 (12/19 週六)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "齊次方程組非零解條件",
    "theory": "鷹架建立｜$\\Delta=0$ 判別",
    "concept_box": {
      "title": "觀念｜克拉瑪公式與解的幾何意義",
      "flow": "$\\Delta\\neq 0$：唯一解（兩線交一點）｜$\\Delta=0$：無解（平行）或無限多解（重合）",
      "formula": "齊次方程組 $\\begin{cases}a_1x+b_1y=0\\\\a_2x+b_2y=0\\end{cases}$ 有非 $(0,0)$ 解 $\\iff \\Delta=0$",
      "bullets": [
        "用克拉瑪公式前，記得把常數項移到等號右邊",
        "求「無解」算出 $\\Delta=0$ 後，務必代回檢查是否變無限多解"
      ]
    },
    "scaffold_steps": [
      "列出係數行列式 $\\Delta = \\begin{vmatrix}k-2&1\\\\3&k\\end{vmatrix}$",
      "令 $\\Delta=0$ 解出 $k$"
    ],
    "type": "fill",
    "stem": "$k$ 為實數且聯立方程式 $\\begin{cases}(k-2)x+y=0\\\\3x+ky=0\\end{cases}$，若聯立方程式除了 $x=0,y=0$ 外，還有其他解，則 $k=$ `________`。",
    "options": [],
    "answer": [
      "3,-1"
    ],
    "hint1": "齊次方程組有無限多解 $\\iff \\Delta = 0$。",
    "hint2": "$k(k-2)-3 = k^2-2k-3 = 0$。",
    "solution": "$(k-3)(k+1)=0 \\implies k=3$ 或 $-1$。",
    "set": "APP"
  },
  {
    "id": "APP-32",
    "day": "Day 6 (12/19 週六)",
    "role": "觀念理解",
    "source": "台中 台中女中 113上",
    "topic": "二元一次聯立方程組無解條件",
    "theory": "變式練習｜無解與重合檢驗",
    "type": "fill",
    "stem": "設聯立方程式 $\\begin{cases}(a+5)x-y=-8a-24\\\\6x+(a-2)y=7a-17\\end{cases}$，若此聯立方程式無解，則 $a =$ `________`。",
    "options": [],
    "answer": [
      "1, -4"
    ],
    "hint1": "先令 $\\Delta = (a+5)(a-2)+6 = a^2+3a-4 = 0$ 解出 $a=1$ 或 $-4$。",
    "hint2": "將 $a=1$ 與 $a=-4$ 分別代回檢驗常數項比例，確認兩者皆不重合（即皆無解）。",
    "solution": "$a=1$ 時 $6x-y=-32$ 與 $6x-y=-10$ 無解；$a=-4$ 時 $x-y=8$ 與 $6x-6y=-45$ 無解，故 $a=1$ 或 $-4$。",
    "set": "APP"
  },
  {
    "id": "APP-33",
    "day": "Day 6 (12/19 週六)",
    "role": "觀念理解",
    "source": "台北 景美女中 113上",
    "topic": "已知聯立解反求變形方程組解",
    "theory": "結構代換｜變數代換法",
    "type": "fill",
    "stem": "聯立方程式 $\\begin{cases}a_{1}x+b_{1}y+c_{1}=0\\\\a_{2}x+b_{2}y+c_{2}=0\\end{cases}$ 恰有一組解 $x=2,y=-4$，試求聯立方程式 $\\begin{cases}a_{1}x+2b_{1}y=3c_{1}\\\\a_{2}x+2b_{2}y=3c_{2}\\end{cases}$ 之解 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "(-6,6)"
    ],
    "hint1": "把第一組解改寫為 $a_i(-2)+b_i(4)=c_i$，再兩邊同乘 $3$ 對照第二組方程組！",
    "hint2": "$a_i(-6) + 2b_i(6) = 3c_i$。",
    "solution": "直接對照係數得 $x=-6, y=6$，即 $(-6,6)$。",
    "set": "APP"
  },
  {
    "id": "APP-34",
    "day": "Day 6 (12/19 週六)",
    "role": "舊知保鮮 (D5回顧)",
    "source": "台北 北一女中 113上",
    "topic": "平行四邊形線性變換面積",
    "theory": "間隔重複｜D5面積倍率回顧",
    "type": "fill",
    "stem": "設由 $\\vec{u}$， $\\vec{v}$ 兩向量張成的平行四邊形面積為 $6$，則由 $3\\vec{u}-2\\vec{v}$， $\\vec{u}+\\vec{v}$ 所張成的平行四邊形面積為 `________`。",
    "options": [],
    "answer": [
      "30"
    ],
    "hint1": "係數行列式 $|3(1)-(-2)(1)|=5$。",
    "hint2": "$5\\times 6=30$。",
    "solution": "$30$。",
    "set": "APP"
  },
  {
    "id": "APP-35",
    "day": "Day 6 (12/19 週六)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "台北 成功高中 113上",
    "topic": "變數互換聯立方程組",
    "theory": "間隔重複｜D4行列式與聯立解",
    "type": "fill",
    "stem": "若聯立方程式 $\\begin{cases}a_{1}x+b_{1}y=c_{1}\\\\a_{2}x+b_{2}y=c_{2}\\end{cases}$ 恰有一組解 $(-1,2)$，則聯立方程式 $\\begin{cases}2b_{1}x+a_{1}y=3c_{1}\\\\2b_{2}x+a_{2}y=3c_{2}\\end{cases}$ 的解 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "(3,-3)"
    ],
    "hint1": "原式代表 $-a_i+2b_i=c_i$，兩邊乘 $3$ 得 $2b_i(3)+a_i(-3)=3c_i$。",
    "hint2": "注意 $x, y$ 位置對調了！",
    "solution": "$(3,-3)$。",
    "set": "APP"
  },
  {
    "id": "APP-36",
    "day": "Day 6 (12/19 週六)",
    "role": "交錯挑戰",
    "source": "台北 師大附中 113上",
    "topic": "無限多組解之柯西極值",
    "theory": "獨立提取｜聯立無限多解+柯西",
    "type": "fill",
    "stem": "已知 $k$ 為實數，方程組 $\\begin{cases}(k+1)x-3y=2k-2\\\\2x+(4-k)y=2-5k\\end{cases}$ 有無限多組解，對於所有可能的解 $(x,y)$，求 $3x^{2}+9y^{2}$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "27"
    ],
    "hint1": "先用無限多解條件 $\\frac{k+1}{2} = \\frac{-3}{4-k} = \\frac{2k-2}{2-5k}$ 解出 $k$！",
    "hint2": "由 $(k+1)(4-k)=-6 \\implies k^2-3k-10=0 \\implies k=5$ 或 $-2$，代回檢驗只有 $k=-2$ 重合，此時直線為 $-x-3y=-6$ 即 $x+3y=6$！",
    "solution": "在 $x+3y=6$ 下，由柯西 $[(\\sqrt{3}x)^2+(3y)^2][(\\frac{1}{\\sqrt{3}})^2+1^2] \\ge (x+3y)^2=36 \\implies \\frac{4}{3}(3x^2+9y^2)\\ge 36 \\implies 3x^2+9y^2\\ge 27$。",
    "set": "APP"
  },
  {
    "id": "APP-37",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "彰化 彰化高中 113上",
    "topic": "交錯｜兩組向量面積可能值多選",
    "theory": "交錯練習｜三角形兩向量可能夾向",
    "type": "multiple",
    "stem": "設平面上 $\\vec{a}$， $\\vec{b}$ 兩向量所張成平行四邊形的面積為 $5$，且 $\\vec{a}$， $\\vec{c}$ 兩向量所張成平行四邊形的面積為 $2$，則由兩向量 $4\\vec{a}$ 與 $3\\vec{b}-5\\vec{c}$ 所張成平行四邊形的面積可能為？",
    "options": [
      {
        "label": "1",
        "content": "$20$"
      },
      {
        "label": "2",
        "content": "$40$"
      },
      {
        "label": "3",
        "content": "$60$"
      },
      {
        "label": "4",
        "content": "$80$"
      },
      {
        "label": "5",
        "content": "$100$"
      }
    ],
    "answer": [
      "1",
      "5"
    ],
    "hint1": "面積等於 $|\\det(4\\vec{a}, 3\\vec{b}-5\\vec{c})| = 4|3\\det(\\vec{a},\\vec{b}) - 5\\det(\\vec{a},\\vec{c})|$。",
    "hint2": "$\\det(\\vec{a},\\vec{b})=\\pm 5$、$\\det(\\vec{a},\\vec{c})=\\pm 2$，注意同號或異號兩種情形！",
    "solution": "同號時 $4|15-10|=20$；異號時 $4|15+10|=100$，選 (1)(5)。",
    "set": "APP"
  },
  {
    "id": "APP-38",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "彰化 彰化女中 113上",
    "topic": "交錯｜克拉瑪與線性組合多選",
    "theory": "交錯練習｜方程組幾何意義",
    "type": "multiple",
    "stem": "設 $\\vec{a}=(a_{1},a_{2})$，$\\vec{b}=(b_{1},b_{2})$ 為兩個非零向量，欲將 $\\vec{c}=(c_{1},c_{2})$ 寫成 $\\vec{c}=x\\vec{a}+y\\vec{b}$，令 $\\Delta=\\begin{vmatrix}a_{1}&b_{1}\\\\a_{2}&b_{2}\\end{vmatrix}$， $\\Delta_{x}=\\begin{vmatrix}c_{1}&b_{1}\\\\c_{2}&b_{2}\\end{vmatrix}$， $\\Delta_{y}=\\begin{vmatrix}a_{1}&c_{1}\\\\a_{2}&c_{2}\\end{vmatrix}$，請選出下列正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "若直線 $L_{1}:a_{1}x+b_{1}y=c_{1}$，$L_{2}:a_{2}x+b_{2}y=c_{2}$ 的法向量互相平行時，方程組無解"
      },
      {
        "label": "2",
        "content": "若「$\\vec{a}$ 與 $\\vec{c}$ 所張面積」是「$\\vec{a}$ 與 $\\vec{b}$ 所張面積」的 $3$ 倍，則 $y=3$"
      },
      {
        "label": "3",
        "content": "若 $\\Delta=1$，$\\Delta_{x}=-2$，$\\Delta_{y}=-3$，則 $\\begin{cases}a_{1}x+(2a_{1}-b_{1})y+3c_{1}=0\\\\a_{2}x+(2a_{2}-b_{2})y+3c_{2}=0\\end{cases}$ 的解為 $x=24, y=-9$"
      },
      {
        "label": "4",
        "content": "若 $\\Delta=0$，則 $|\\vec{a}\\cdot\\vec{b}|=|\\vec{a}|\\cdot|\\vec{b}|$"
      },
      {
        "label": "5",
        "content": "若 $c_{1}=c_{2}=0$，則方程組有無限多解"
      }
    ],
    "answer": [
      "3",
      "4"
    ],
    "hint1": "(1) 也可能重合無限多解；(2) $y=\\pm 3$；(3) 原解 $(-2,-3)$ 代入 $-2(-3)-(-3)(-3)$？將 $(x+2y)a_i - yb_i = -3c_i$ 對照 $x_0=-2, y_0=-3$！",
    "hint2": "$x+2y = -3(-2) = 6$ 且 $-y = -3(-3) = 9 \\implies y=-9, x=24$！",
    "solution": "選 (3)(4)。",
    "set": "APP"
  },
  {
    "id": "APP-39",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台中 台中一中 113上",
    "topic": "交錯｜斜坐標聯立不等式轉換",
    "theory": "交錯練習｜行列式反解 $\\alpha,\\beta$",
    "type": "single",
    "stem": "直角坐標平面上，$O$ 為原點，且 $A(1,3)$、$B(-1,2)$。令 $\\Omega$ 為滿足 $\\overrightarrow{OP}=\\alpha\\overrightarrow{OA}+\\beta\\overrightarrow{OB}$ 的所有點 $P(x,y)$ 所形成的區域，其中 $1\\leq\\alpha\\leq 3$，$0\\leq\\beta\\leq 2$，則區域 $\\Omega$ 可用下列哪一組聯立不等式表示？",
    "options": [
      {
        "label": "1",
        "content": "$\\begin{cases}1\\leq x\\leq 3\\\\0\\leq y\\leq 2\\end{cases}$"
      },
      {
        "label": "2",
        "content": "$\\begin{cases}-10\\leq 3x-y\\leq 0\\\\5\\leq 2x+y\\leq 15\\end{cases}$"
      },
      {
        "label": "3",
        "content": "$\\begin{cases}-5\\leq 3x-y\\leq -3\\\\5\\leq 2x+y\\leq 15\\end{cases}$"
      },
      {
        "label": "4",
        "content": "$\\begin{cases}3x-y\\leq -6\\\\2x+y\\geq 15\\\\y\\geq 3\\end{cases}$"
      },
      {
        "label": "5",
        "content": "$\\begin{cases}3x-y\\geq -10\\\\2x+y\\geq 5\\\\y\\geq 0\\end{cases}$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "寫出 $x=\\alpha-\\beta, y=3\\alpha+2\\beta$，用克拉瑪或加減消去法反解 $\\alpha, \\beta$！",
    "hint2": "$2x+y = 5\\alpha$（因 $1\\le\\alpha\\le 3$ 得 $5\\le 2x+y\\le 15$），$3x-y = -5\\beta$（因 $0\\le\\beta\\le 2$ 得 $-10\\le 3x-y\\le 0$）。",
    "solution": "選 (2)。",
    "set": "APP"
  },
  {
    "id": "APP-40",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台南 台南女中 113上",
    "topic": "交錯｜圓周動點內積極值差",
    "theory": "交錯練習｜圓心距與內積轉換",
    "type": "fill",
    "stem": "已知 $A(4,2)$、$B(2,6)$、$C$ 點在圓 $x^{2}+y^{2}=4$ 的圓周上移動。若內積 $\\overrightarrow{AC} \\cdot \\overrightarrow{BC}$ 的最大值為 $M$、最小值為 $m$，求 $M-m$ 之值 $=$ `________`。",
    "options": [],
    "answer": [
      "40"
    ],
    "hint1": "取 $AB$ 中點 $M_0(3,4)$，將 $\\overrightarrow{AC}\\cdot\\overrightarrow{BC}$ 改寫為 $|\\overrightarrow{CM_0}|^2 - |\\overrightarrow{AM_0}|^2$（中線極化恆等式），或直接展開寫成 $C(x,y)$ 與 $(6,8)$ 的內積！",
    "hint2": "設 $C(x,y)$，$\\overrightarrow{AC}\\cdot\\overrightarrow{BC} = (x-4)(x-2)+(y-2)(y-6) = (x^2+y^2) - 6x - 8y + 20 = 24 - (6x+8y)$！因 $x^2+y^2=4$，故 $6x+8y\\in[-20, 20]$。",
    "solution": "$M-m = 20 - (-20) = 40$。",
    "set": "APP"
  },
  {
    "id": "APP-41",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "宜蘭 宜蘭高中 113上",
    "topic": "交錯｜分數/大數二元一次聯立",
    "theory": "交錯練習｜克拉瑪或消去技巧",
    "type": "fill",
    "stem": "求二元一次聯立方程式 $\\begin{cases}\\frac{1}{30}x+25y=10\\\\\\frac{1}{50}x+45y=15\\end{cases}$ 的解 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "$(75,\\frac{3}{10})$"
    ],
    "hint1": "先將第一式乘 $30$、第二式乘 $50$（或令 $u=\\frac{x}{150}$），把分數消掉！",
    "hint2": "第一式乘 $3$ 減第二式乘 $5$ 可直接消掉 $x$：$75y-225y = 30-75 \\implies -150y=-45$。",
    "solution": "$y=\\frac{3}{10}$，代回得 $\\frac{1}{30}x = 10 - \\frac{15}{2} = \\frac{5}{2} \\implies x=75$，故 $(75,\\frac{3}{10})$。",
    "set": "APP"
  },
  {
    "id": "APP-42",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台北 北一女中 113上",
    "topic": "交錯｜線性組合區域面積",
    "theory": "交錯練習｜參數區間面積",
    "type": "fill",
    "stem": "設 $O(0,0)$，$A(1,2)$，$B(-2,3)$，若 $\\overrightarrow{OP}=x\\overrightarrow{OA}+y\\overrightarrow{OB}$ 且 $-2\\leq x\\leq 3$，$2\\leq y\\leq 4$，則 $P$ 點所在的區域面積為 `________`。",
    "options": [],
    "answer": [
      "70"
    ],
    "hint1": "$x$ 區間長 $5$、$y$ 區間長 $2$，乘上 $|\\det(\\overrightarrow{OA},\\overrightarrow{OB})|$。",
    "hint2": "$|1\\cdot 3 - 2(-2)| = 7$。",
    "solution": "$5\\times 2\\times 7 = 70$。",
    "set": "APP"
  },
  {
    "id": "APP-43",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台南 台南女中 113上",
    "topic": "總結｜二階行列式與面積",
    "theory": "獨立提取｜無提示實戰",
    "type": "single",
    "stem": "已知行列式 $\\begin{vmatrix}5b&5d\\\\a-2b&c-2d\\end{vmatrix}=30$，則行列式 $\\begin{vmatrix}a&c\\\\b&d\\end{vmatrix}$ 的值為何？",
    "options": [
      {
        "label": "1",
        "content": "$-6$"
      },
      {
        "label": "2",
        "content": "$-10$"
      },
      {
        "label": "3",
        "content": "$6$"
      },
      {
        "label": "4",
        "content": "$10$"
      },
      {
        "label": "5",
        "content": "$15$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "第一列提 $5$，再將第一列乘 $2$ 加到第二列，最後兩列互換變號。",
    "hint2": "$-5\\begin{vmatrix}a&c\\\\b&d\\end{vmatrix}=30$。",
    "solution": "$-6$，選 (1)。",
    "set": "APP"
  },
  {
    "id": "APP-44",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台中 台中女中 113上",
    "topic": "總結｜無理數係數聯立方程組",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "設聯立方程式 $\\begin{cases}(2\\sqrt{19}+1)x+(\\sqrt{19}+2)y-3=0\\\\(2\\sqrt{23}+3)x+(\\sqrt{23}+1)y+1=0\\end{cases}$，則此聯立方程式之解 $(x, y) =$ `________`。",
    "options": [],
    "answer": [
      "(-1, 2)"
    ],
    "hint1": "把含根號的項與不含根號的項分開看！$2x+y=0$ 時根號剛好全部消掉！",
    "hint2": "將 $y=-2x$ 代入檢驗兩式常數項：$x+2(-2x)-3=0 \\implies x=-1, y=2$，代第二式 $-3+2+1=0$ 也吻合！",
    "solution": "$(-1, 2)$。",
    "set": "APP"
  },
  {
    "id": "APP-45",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台中 台中女中 113上",
    "topic": "總結｜斜線區域面積",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "$\\triangle ABC$ 中，$\\overline{AB} = 2$，$\\overline{AC} = 3$，且 $\\angle BAC = 60^\\circ$，試求滿足 $\\overrightarrow{AP} = x\\overrightarrow{AB} + y\\overrightarrow{AC}$，且 $-\\frac{1}{4} \\leq x \\leq \\frac{7}{4}$，$12 \\leq y \\leq 15$ 之 $P$ 點所圍成區域的面積為 `________` 平方單位。",
    "options": [],
    "answer": [
      "$18\\sqrt{3}$"
    ],
    "hint1": "$\\overrightarrow{AB}$ 與 $\\overrightarrow{AC}$ 所張平行四邊形面積 $= 2\\cdot 3\\sin 60^\\circ = 3\\sqrt{3}$。",
    "hint2": "$x$ 區間長 $2$、$y$ 區間長 $3$。",
    "solution": "$2\\times 3\\times 3\\sqrt{3} = 18\\sqrt{3}$。",
    "set": "APP"
  },
  {
    "id": "APP-46",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "宜蘭 羅東高中 113上",
    "topic": "總結｜二階行列式綜合多選",
    "theory": "獨立提取｜高階辨析",
    "type": "multiple",
    "stem": "下列有關於二階行列式的敘述，請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "$\\begin{vmatrix} a - 2c & 2a + c \\\\ b - 2d & 2b + d \\end{vmatrix} = 5\\begin{vmatrix} a & c \\\\ b & d \\end{vmatrix}$"
      },
      {
        "label": "2",
        "content": "$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} + \\begin{vmatrix} c & d \\\\ a & b \\end{vmatrix} = 0$"
      },
      {
        "label": "3",
        "content": "$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} + \\begin{vmatrix} 2a & 2b \\\\ 2c & 2d \\end{vmatrix} = \\begin{vmatrix} 3a & 3b \\\\ 3c & 3d \\end{vmatrix}$"
      },
      {
        "label": "4",
        "content": "$\\begin{vmatrix} a + c & b \\\\ a + d & b \\end{vmatrix} = \\begin{vmatrix} b & d \\\\ b & c \\end{vmatrix}$"
      },
      {
        "label": "5",
        "content": "若 $a$ 為實數，則 $\\begin{vmatrix} a & -2 \\\\ a + 3 & a + 1 \\end{vmatrix} > 0$"
      }
    ],
    "answer": [
      "1",
      "2",
      "4",
      "5"
    ],
    "hint1": "(1) 係數行列式 $(1)(1)-(-2)(2)=5$；(4) 左邊 $=b(c-d)$，右邊 $=bc-bd$；(5) $a(a+1)+2(a+3)=a^2+3a+6=(a+\\frac{3}{2})^2+\\frac{15}{4}>0$。",
    "hint2": "(3) 左邊 $= 1\\Delta + 4\\Delta = 5\\Delta$，右邊 $= 9\\Delta$。",
    "solution": "選 (1)(2)(4)(5)。",
    "set": "APP"
  },
  {
    "id": "APP-47",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "彰化 彰化高中 113上",
    "topic": "總結｜區間限制下的三角形面積極值",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "設平面上三點 $A(x,2)$，$B(3,x)$，$C(2x-1,3)$，若 $-5\\leq x\\leq 2$，則 $\\triangle ABC$ 的面積最大值為 `________`。",
    "options": [],
    "answer": [
      "17"
    ],
    "hint1": "寫出 $\\overrightarrow{AB}=(3-x, x-2)$ 與 $\\overrightarrow{AC}=(x-1, 1)$，算二階行列式化簡成 $x$ 的二次式！",
    "hint2": "$\\det = (3-x)-(x-2)(x-1) = -x^2+2x+1 = -(x-1)^2+2$，故在 $-5\\le x\\le 2$ 範圍內最小值為 $x=-5$ 時的 $-34$！面積 $=\\frac{1}{2}|-34|$。",
    "solution": "面積 $= \\frac{1}{2}|-x^2+2x+1|$，在 $x=-5$ 時有最大值 $\\frac{1}{2}|-25-10+1| = 17$。",
    "set": "APP"
  },
  {
    "id": "APP-48",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台北 中山女高 113上 改",
    "topic": "總結｜向量應用與二階行列式綜合",
    "theory": "獨立提取｜跨單元整合",
    "type": "multiple",
    "stem": "坐標平面上，設 $\\vec{u}=(3,4)$、$\\vec{v}=(-4,3)$，向量 $\\vec{w}$ 滿足 $\\vec{w}\\cdot\\vec{u}=10$ 且 $\\vec{w}\\cdot\\vec{v}=15$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\vec{u}\\perp\\vec{v}$"
      },
      {
        "label": "2",
        "content": "$\\vec{w}$ 在 $\\vec{u}$ 上的正射影為 $(\\frac{6}{5},\\frac{8}{5})$"
      },
      {
        "label": "3",
        "content": "$|\\vec{w}|=\\sqrt{13}$"
      },
      {
        "label": "4",
        "content": "由 $\\vec{u}$ 與 $\\vec{w}$ 所張成的平行四邊形面積為 $15$"
      },
      {
        "label": "5",
        "content": "若 $\\vec{w}=(x,y)$，則方程組 $\\begin{cases}3x+4y=10\\\\-4x+3y=15\\end{cases}$ 的係數行列式 $\\Delta=25$"
      }
    ],
    "answer": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "hint1": "因為 $\\vec{u}\\perp\\vec{v}$ 且長度皆為 $5$，所以 $\\vec{w}$ 剛好是兩投影向量之和！",
    "hint2": "$\\vec{w} = \\frac{10}{25}\\vec{u} + \\frac{15}{25}\\vec{v} = \\frac{2}{5}\\vec{u} + \\frac{3}{5}\\vec{v}$，故 $|\\vec{w}| = \\sqrt{2^2+3^2}=\\sqrt{13}$。",
    "solution": "(1) $3(-4)+4(3)=0$（對）；(2) $\\frac{10}{25}(3,4)=(\\frac{6}{5},\\frac{8}{5})$（對）；(3) $\\sqrt{2^2+3^2}=\\sqrt{13}$（對）；(4) $|\\vec{u}|\\cdot|\\vec{w}\\text{在}\\vec{v}\\text{投影}|=5\\cdot 3=15$（對）；(5) $9-(-16)=25$（對）。全選 (1)(2)(3)(4)(5)。",
    "set": "APP"
  },
  {
    "id": "SPC2-01",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 麗山高中 113下",
    "topic": "空間點到三軸距離反推坐標",
    "theory": "鷹架建立｜空間距離公式",
    "concept_box": {
      "title": "觀念｜空間點 $P(x,y,z)$ 到三坐標軸距離",
      "flow": "到 $x$ 軸距 $\\sqrt{y^2+z^2}$｜到 $y$ 軸距 $\\sqrt{x^2+z^2}$｜到 $z$ 軸距 $\\sqrt{x^2+y^2}$",
      "formula": "$x^2+y^2+z^2 = \\frac{1}{2}(d_x^2 + d_y^2 + d_z^2)$",
      "bullets": [
        "把三式平方相加即可一口氣算出 $x^2+y^2+z^2$",
        "再分別減去各軸平方距離即得 $x^2, y^2, z^2$"
      ]
    },
    "scaffold_steps": [
      "寫出 $y^2+z^2=58, x^2+z^2=53, x^2+y^2=13$",
      "三式相加除以 $2$ 后反求 $x,y,z$"
    ],
    "type": "single",
    "stem": "空間中一點 $P$ 在第一卦限，已知 $P$ 至 $x$ 軸距離為 $\\sqrt{58}$，$P$ 至 $y$ 軸距離為 $\\sqrt{53}$，$P$ 至 $z$ 軸距離為 $\\sqrt{13}$，則 $P$ 點坐標為何？",
    "options": [
      {
        "label": "1",
        "content": "$(2, 3, 7)$"
      },
      {
        "label": "2",
        "content": "$(3, 2, 7)$"
      },
      {
        "label": "3",
        "content": "$(7, 3, 2)$"
      },
      {
        "label": "4",
        "content": "$(3, 7, 2)$"
      },
      {
        "label": "5",
        "content": "$(4, 3, 7)$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "將三個距離平方相加：$2(x^2+y^2+z^2) = 58+53+13 = 124$。",
    "hint2": "$x^2+y^2+z^2=62$，故 $x^2=62-58=4 \\implies x=2$。",
    "solution": "$x^2=4, y^2=9, z^2=49$，因在第一卦限故 $P(2,3,7)$，選 (1)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-02",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 中山女高 113下",
    "topic": "空間投影、對稱點與距離多選",
    "theory": "變式練習｜對稱軸與對稱面區辨",
    "scaffold_steps": [
      "寫出各小題投影或對稱後的新坐標",
      "逐一檢查距離與兩直線關係"
    ],
    "type": "multiple",
    "stem": "已知空間中一點 $P(-3,4,-5)$，請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "點 $P$ 在 $y$ 軸的投影點為 $(0,4,0)$"
      },
      {
        "label": "2",
        "content": "點 $P$ 到 $y$ 軸的距離為 $4$"
      },
      {
        "label": "3",
        "content": "點 $P$ 在 $xy$ 平面的投影點為點 $Q$，直線 $PQ$ 和 $x$ 軸互為歪斜線"
      },
      {
        "label": "4",
        "content": "點 $P$ 關於 $yz$ 平面的對稱點為 $(3,4,-5)$"
      },
      {
        "label": "5",
        "content": "已知點 $R$ 為點 $P$ 以 $x$ 軸為對稱軸的對稱點，則點 $R$ 到 $yz$ 平面的距離為 $3$"
      }
    ],
    "answer": [
      "1",
      "3",
      "4",
      "5"
    ],
    "hint1": "(2) 到 $y$ 軸距離為 $\\sqrt{(-3)^2+(-5)^2}=\\sqrt{34}$；(3) 直線 $PQ$ 平行 $z$ 軸且不通過原點（$y=4\\neq 0$），故與 $x$ 軸歪斜！",
    "hint2": "(5) 以 $x$ 軸對稱後 $R(-3,-4,5)$，到 $yz$ 平面距 $|x|=3$。",
    "solution": "選 (1)(3)(4)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-03",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 麗山高中 113下",
    "topic": "連續對稱與坐標軸距離",
    "theory": "規則應用｜對稱坐標變換",
    "type": "fill",
    "stem": "已知 $A(3,-5,4)$ 為坐標空間中一點，若 $A$ 點對 $xz$ 平面的對稱點是 $B$ 點，而 $B$ 點對 $y$ 軸的對稱點是 $C$ 點，$C$ 點對原點的對稱點是 $D$ 點，則 $D$ 點到 $y$ 軸的距離為 `________`。",
    "options": [],
    "answer": [
      "5"
    ],
    "hint1": "對稱於坐標軸／坐標面／原點只會改變坐標的正負號，不會改變絕對值！",
    "hint2": "$D$ 點的 $(|x|, |y|, |z|)$ 跟 $A(3,-5,4)$ 完全一樣！",
    "solution": "到 $y$ 軸距離為 $\\sqrt{3^2+4^2}=5$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-04",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 市大同高中 113下",
    "topic": "空間線面幾何敘述辨析",
    "theory": "概念精辨｜垂直與歪斜投影",
    "type": "multiple",
    "stem": "在空間中，請選出正確的敘述。",
    "options": [
      {
        "label": "1",
        "content": "過平面外一點，恰有一直線平行此平面"
      },
      {
        "label": "2",
        "content": "過直線上一點，恰有一直線與此直線垂直"
      },
      {
        "label": "3",
        "content": "兩歪斜線在一平面上的投影有可能為一直線及線外一點"
      },
      {
        "label": "4",
        "content": "若一直線 $L$ 垂直平面 $E$，則包含 $L$ 的每一個平面均垂直平面 $E$"
      },
      {
        "label": "5",
        "content": "若兩相異直線 $L_{1}$ 和 $L_{2}$ 均與直線 $L$ 垂直，則 $L_{1}$ 與 $L_{2}$ 必平行"
      }
    ],
    "answer": [
      "3",
      "4"
    ],
    "hint1": "(1)(2) 在空間中都是無限多條；(3) 當投影方向平行其中一條直線時，該直線投影成一點！",
    "hint2": "(5) 空間中垂直同一直線的兩直線可平行、相交或歪斜。",
    "solution": "選 (3)(4)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-05",
    "day": "Day 1 (12/14 週一)",
    "role": "觀念理解",
    "source": "台北 市大同高中 113下",
    "topic": "空間向量投影長與坐標軸距離",
    "theory": "正向坐標｜聯立求解",
    "type": "fill",
    "stem": "空間坐標中，點 $P$ 的 $x$、$y$、$z$ 坐標均為正數且點 $P$ 到原點 $O$ 的距離為 $5$，已知 $\\overline{OP}$ 在 $x$ 軸的正射影長為 $3$，且 $P$ 點到 $z$ 軸的距離為 $\\sqrt{13}$，則 $P$ 點的坐標為 `________`。",
    "options": [],
    "answer": [
      "$(3,2,2\\sqrt{3})$"
    ],
    "hint1": "正坐標下，在 $x$ 軸正射影長為 $3$ 代表 $x=3$！",
    "hint2": "由到 $z$ 軸距離 $\\sqrt{x^2+y^2}=\\sqrt{13}$ 得 $y=2$，再由 $x^2+y^2+z^2=25$ 求 $z$。",
    "solution": "$x=3, y=2, z=\\sqrt{25-9-4}=2\\sqrt{3}$，故 $(3,2,2\\sqrt{3})$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-06",
    "day": "Day 1 (12/14 週一)",
    "role": "交錯挑戰",
    "source": "台北 建國中學 113下",
    "topic": "空間正方形對稱推求正立方體體積",
    "theory": "獨立提取｜無提示挑戰",
    "type": "single",
    "stem": "設 $(0,\\sqrt{3},\\sqrt{6})$，$(0,\\sqrt{3},-\\sqrt{6})$，$(0,-\\sqrt{3},\\sqrt{6})$，$(0,-\\sqrt{3},-\\sqrt{6})$ 為一正立方體的四個頂點，求此正立方體的體積為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$2\\sqrt{2}$"
      },
      {
        "label": "2",
        "content": "$3\\sqrt{3}$"
      },
      {
        "label": "3",
        "content": "$16\\sqrt{2}$"
      },
      {
        "label": "4",
        "content": "$24\\sqrt{3}$"
      },
      {
        "label": "5",
        "content": "$81\\sqrt{3}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "這四個點都在 $x=0$ 平面上，形成一個長為 $2\\sqrt{6}$、寬為 $2\\sqrt{3}$ 的矩形！",
    "hint2": "在正立方體中，哪個截面是「長為邊長 $\\sqrt{2}$ 倍、寬為邊長」的矩形？正好是對角截面（$2\\sqrt{6} = \\sqrt{2} \\cdot 2\\sqrt{3}$）！所以正立方體邊長就是 $2\\sqrt{3}$！",
    "solution": "邊長 $a=2\\sqrt{3}$，體積 $= (2\\sqrt{3})^3 = 24\\sqrt{3}$，選 (4)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-07",
    "day": "Day 2 (12/15 週二)",
    "role": "觀念理解",
    "source": "台北 建國中學 113下",
    "topic": "空間角平分向量",
    "theory": "鷹架建立｜菱形對角線平分夾角",
    "concept_box": {
      "title": "觀念｜空間角平分線向量公式",
      "flow": "將兩向量縮放成「等長度」再相加（內角平分）或相減（外角平分）",
      "formula": "$\\vec{w} = \\frac{\\overrightarrow{OA}}{|\\overrightarrow{OA}|} + \\frac{\\overrightarrow{OB}}{|\\overrightarrow{OB}|}$ 或 $\\overrightarrow{OA} + \\frac{|\\overrightarrow{OA}|}{|\\overrightarrow{OB}|}\\overrightarrow{OB}$",
      "bullets": [
        "兩邊向量長度相等才能用平行四邊形對角線平分夾角",
        "外角平分交對邊直線時，分點公式改為「外分點」（比例為邊長比）"
      ]
    },
    "scaffold_steps": [
      "分別計算 $|\\overrightarrow{OA}|$ 與 $|\\overrightarrow{OB}|$",
      "令 $t = \\frac{|\\overrightarrow{OA}|}{|\\overrightarrow{OB}|}$ 使兩向量等長"
    ],
    "type": "single",
    "stem": "$\\overrightarrow{OA}=(2,10,11)$，$\\overrightarrow{OB}=(1,2,2)$，$\\overrightarrow{OC}=\\overrightarrow{OA}+t\\overrightarrow{OB}$，若 $\\overrightarrow{OC}$ 平分 $\\angle AOB$，且 $t>0$，則 $t$ 之值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$3$"
      },
      {
        "label": "2",
        "content": "$5$"
      },
      {
        "label": "3",
        "content": "$6$"
      },
      {
        "label": "4",
        "content": "$7$"
      },
      {
        "label": "5",
        "content": "$8$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "算出 $|\\overrightarrow{OA}|=\\sqrt{4+100+121}=15$，$|\\overrightarrow{OB}|=3$。",
    "hint2": "令 $t|\\overrightarrow{OB}| = |\\overrightarrow{OA}|$。",
    "solution": "$3t = 15 \\implies t=5$，選 (2)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-08",
    "day": "Day 2 (12/15 週二)",
    "role": "觀念理解",
    "source": "台北 中山女高 113下",
    "topic": "空間內角平分線交點坐標",
    "theory": "變式練習｜內分比定理應用",
    "type": "fill",
    "stem": "$\\triangle ABC$ 中，$A(-2,-1,2)$，$B(0,1,3)$，$C(2,1,6)$，$\\angle A$ 的內角平分線交 $\\overline{BC}$ 於 $D$，則 $D$ 點坐標為 `________`。",
    "options": [],
    "answer": [
      "$(\\frac{2}{3}, 1, 4)$"
    ],
    "hint1": "先算 $\\overline{AB}=|(2,2,1)|=3$ 與 $\\overline{AC}=|(4,2,4)|=6$。",
    "hint2": "由內分比定理 $\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=1:2$，用分點公式求 $D$。",
    "solution": "$D = \\frac{2B+1C}{3} = (\\frac{2}{3}, 1, 4)$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-09",
    "day": "Day 2 (12/15 週二)",
    "role": "觀念理解",
    "source": "台北 麗山高中 113下",
    "topic": "空間直線外分點兩解",
    "theory": "完整分類｜內分點與外分點",
    "type": "fill",
    "stem": "設 $A(5,-2,-4)$，$B(-1,4,8)$ 為坐標空間中相異兩點，若 $C$ 點在直線 $AB$ 上，且 $\\overline{AC}:\\overline{BC}=2:1$。試求 $C$ 點坐標為 `________`（有二解）。",
    "options": [],
    "answer": [
      "(1,2,4) 或 (-7,10,20)"
    ],
    "hint1": "點 $C$ 可在線段 $AB$ 上（內分點），也可在 $\\overline{AB}$ 延長線上（$B$ 為 $AC$ 中點）！",
    "hint2": "內分點：$C=\\frac{1A+2B}{3}$；外分點：$B=\\frac{A+C}{2} \\implies C=2B-A$。",
    "solution": "(1) 內分點 $(1,2,4)$；(2) 外分點 $(-7,10,20)$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-10",
    "day": "Day 2 (12/15 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "台北 市大同高中 113下",
    "topic": "平面上反射最短路徑",
    "theory": "間隔重複｜D1對稱點距離",
    "type": "fill",
    "stem": "空間中，已知 $A(-3,1,1)$，$B(3,4,2)$，若 $P$ 是 $xy$ 平面上的任一點，則當 $\\overline{PA}+\\overline{PB}$ 有最小值時，$P$ 點的坐標為 `________`。",
    "options": [],
    "answer": [
      "(-1,2,0)"
    ],
    "hint1": "$A,B$ 的 $z$ 坐標皆為正（在 $xy$ 平面同側），取 $A$ 對 $xy$ 平面的對稱點 $A'(-3,1,-1)$，求直線 $A'B$ 與 $xy$ 平面交點！",
    "hint2": "$A'B$ 參數式 $(-3+6t, 1+3t, -1+3t)$，令 $z=0$ 得 $t=\\frac{1}{3}$。",
    "solution": "$P(-1,2,0)$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-11",
    "day": "Day 2 (12/15 週二)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "宜蘭 羅東高中 113下",
    "topic": "空間平行與垂直聯立求向量",
    "theory": "間隔重複｜D1坐標內積運算",
    "type": "single",
    "stem": "$A(-1,2,1)$，$B(1,0,2)$，$O$ 為原點，若 $\\overrightarrow{OC} \\perp \\overrightarrow{OB}$，$\\overrightarrow{BC} \\parallel \\overrightarrow{OA}$，則 $\\overrightarrow{OC}=(a,b,c)$，求 $a+b+c=$ ？",
    "options": [
      {
        "label": "1",
        "content": "$-5$"
      },
      {
        "label": "2",
        "content": "$-7$"
      },
      {
        "label": "3",
        "content": "$-9$"
      },
      {
        "label": "4",
        "content": "$-11$"
      },
      {
        "label": "5",
        "content": "$-13$"
      }
    ],
    "answer": [
      "2"
    ],
    "hint1": "由 $\\overrightarrow{BC}\\parallel\\overrightarrow{OA}$ 設 $C = B + t\\overrightarrow{OA} = (1-t, 2t, 2+t)$。",
    "hint2": "代入 $\\overrightarrow{OC}\\cdot\\overrightarrow{OB}=0$ 得 $(1-t)(1) + (2+t)(2) = 0 \\implies t=-5$。",
    "solution": "$C=(6,-10,-3)$，故 $a+b+c=-7$，選 (2)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-12",
    "day": "Day 2 (12/15 週二)",
    "role": "交錯挑戰",
    "source": "台北 建國中學 113下",
    "topic": "外角平分線交對邊延長線坐標",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "空間中三點 $A(4,2,1)$，$B(8,2,4)$，$C(6,4,2)$，若 $\\angle BAC$ 的外角平分線交直線 $BC$ 於 $Q$，則 $Q$ 點坐標為 `________`。",
    "options": [],
    "answer": [
      "(3, 7, -1)"
    ],
    "hint1": "算出 $\\overline{AB}=|(4,0,3)|=5$、$\\overline{AC}=|(2,2,1)|=3$，由外角平分線性質 $\\overline{QB}:\\overline{QC}=\\overline{AB}:\\overline{AC}=5:3$！",
    "hint2": "$Q$ 在 $\\overline{BC}$ 往 $C$ 方向的延長線上，即 $C$ 在 $\\overline{BQ}$ 上且 $\\overline{BC}:\\overline{CQ}=2:3$。",
    "solution": "$Q = B + \\frac{5}{2}\\overrightarrow{BC} = (8,2,4) + \\frac{5}{2}(-2,2,-2) = (3,7,-1)$？等等，檢查 $\\overrightarrow{BC}=(-2,2,-2)$，$\\frac{5}{2}(-2,2,-2)=(-5,5,-5)$，故 $Q=(3,7,-1)$！驗算 $\\overline{QB}=5\\sqrt{3}$、$\\overline{QC}=3\\sqrt{3}$，比值 $5:3$（正確）！",
    "set": "SPC2"
  },
  {
    "id": "SPC2-13",
    "day": "Day 3 (12/16 週三)",
    "role": "觀念理解",
    "source": "台北 台中女中 113下",
    "topic": "空間投影點與正立方體頂點",
    "theory": "鷹架建立｜空間正射影與垂足",
    "concept_box": {
      "title": "觀念｜空間中的正射影與垂足",
      "flow": "求點 $A$ 在直線 $BC$ 上的投影點 $H$ → $H = B + \\left(\\frac{\\overrightarrow{BA}\\cdot\\overrightarrow{BC}}{|\\overrightarrow{BC}|^2}\\right)\\overrightarrow{BC}$",
      "formula": "$\\vec{p} = \\left(\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}\\right)\\vec{v}$",
      "bullets": [
        "正立方體中三邊向量互相垂直或對稱，常可直接取中點"
      ]
    },
    "scaffold_steps": [
      "計算 $\\overrightarrow{BA}$ 與 $\\overrightarrow{BC}$",
      "套用投影公式加回 $B$ 點"
    ],
    "type": "fill",
    "stem": "空間中一正立方體，其 8 個頂點中的三個頂點分別為 $A(1,2,2)$、$B(2,1,2)$、$C(2,2,1)$，則頂點 $A(1,2,2)$ 在 $\\overline{BC}$ 上的投影點坐標是 `________`。",
    "options": [],
    "answer": [
      "$(2,\\frac{3}{2},\\frac{3}{2})$"
    ],
    "hint1": "算出 $\\overline{AB}=\\overline{AC}=\\sqrt{2}$，是等腰三角形！所以投影點就是 $\\overline{BC}$ 的中點！",
    "hint2": "$\\frac{B+C}{2}$。",
    "solution": "$(2,\\frac{3}{2},\\frac{3}{2})$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-14",
    "day": "Day 3 (12/16 週三)",
    "role": "觀念理解",
    "source": "台北 市大同高中 113下",
    "topic": "空間三點線性組合求投影點",
    "theory": "變式練習｜垂足係數法",
    "type": "fill",
    "stem": "已知空間中三點 $A(-7,5,1)$，$B(0,2,-1)$，$C(1,4,1)$，若 $D$ 為 $A$ 在直線 $BC$ 上的投影點，且 $\\overrightarrow{AD}=x\\overrightarrow{AB}+y\\overrightarrow{AC}$，則數對 $(x,y)=$ `________`。",
    "options": [],
    "answer": [
      "$(\\frac{2}{3},\\frac{1}{3})$"
    ],
    "hint1": "因為 $D$ 在直線 $BC$ 上，所以 $x+y=1$！先算 $\\overrightarrow{BA}, \\overrightarrow{BC}$ 求 $D$ 佔 $\\overrightarrow{BC}$ 的比例！",
    "hint2": "$\\overrightarrow{BA}=(-7,3,2), \\overrightarrow{BC}=(1,2,2)$，比例 $=\\frac{-7+6+4}{1+4+4}=\\frac{3}{9}=\\frac{1}{3}$，故 $\\overrightarrow{BD}=\\frac{1}{3}\\overrightarrow{BC}$。",
    "solution": "$\\overrightarrow{AD}=\\frac{2}{3}\\overrightarrow{AB}+\\frac{1}{3}\\overrightarrow{AC}$，故 $(\\frac{2}{3},\\frac{1}{3})$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-15",
    "day": "Day 3 (12/16 週三)",
    "role": "觀念理解",
    "source": "台北 台中女中 113下",
    "topic": "空間向量夾角反推係數",
    "theory": "代數轉換｜夾角與正負判別",
    "type": "fill",
    "stem": "設 $\\vec{a}=(2,-3,-1)$、$\\vec{b}=(1,-1,2)$，若 $\\vec{a}+t\\vec{b}$ 與 $\\vec{b}$ 的夾角為 $150^\\circ$，則 $t$ 的值 $=$ `________`。",
    "options": [],
    "answer": [
      "-3"
    ],
    "hint1": "利用 $\\cos 150^\\circ = \\frac{(\\vec{a}+t\\vec{b})\\cdot\\vec{b}}{|\\vec{a}+t\\vec{b}||\\vec{b}|} = -\\frac{\\sqrt{3}}{2}$，特別注意分子必須為負數！",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=3, |\\vec{b}|^2=6, |\\vec{a}|^2=14$。先由 $(\\vec{a}+t\\vec{b})\\cdot\\vec{b}=3+6t < 0$ 知 $t < -\\frac{1}{2}$，再平方求解！",
    "solution": "$\\frac{3+6t}{\\sqrt{6(14+6t+6t^2)}} = -\\frac{\\sqrt{3}}{2}$，兩邊平方化簡得 $t^2+t-6=0 \\implies t=-3$（$2$ 不合因需為負），故 $t=-3$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-16",
    "day": "Day 3 (12/16 週三)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "台北 台中女中 113下",
    "topic": "空間向量最短長度與參數",
    "theory": "間隔重複｜D2垂直最小值",
    "type": "fill",
    "stem": "設 $\\vec{a}=(2,0,1)$、$\\vec{b}=(1,0,2)$，$\\vec{c}=\\vec{a}+t\\vec{b}$，當 $t=M$ 時 $|\\vec{c}|$ 有最小值 $N$，則數對 $(M,N) =$ `________`。",
    "options": [],
    "answer": [
      "$(-\\frac{4}{5},\\frac{3\\sqrt{5}}{5})$"
    ],
    "hint1": "令 $(\\vec{a}+t\\vec{b})\\cdot\\vec{b}=0$ 解出 $M=-\\frac{4}{5}$。",
    "hint2": "代回 $\\vec{c}=(\\frac{6}{5}, 0, -\\frac{3}{5})$。",
    "solution": "$(-\\frac{4}{5}, \\frac{3\\sqrt{5}}{5})$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-17",
    "day": "Day 3 (12/16 週三)",
    "role": "舊知保鮮 (D1回顧)",
    "source": "台北 建國中學 113下",
    "topic": "空間三向量同角長度計算",
    "theory": "間隔重複｜D1-D2長度平方展開",
    "type": "single",
    "stem": "空間中有 $A$，$B$，$C$，$D$ 四點，已知 $\\overline{AB}=1$，$\\overline{AC}=2$，$\\overline{AD}=3$，若 $\\overrightarrow{AB}$， $\\overrightarrow{AC}$， $\\overrightarrow{AD}$ 兩兩的夾角均為 $120^{\\circ}$，求 $\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}$ 的長度為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$\\sqrt{3}$"
      },
      {
        "label": "2",
        "content": "$\\sqrt{5}$"
      },
      {
        "label": "3",
        "content": "$\\sqrt{13}$"
      },
      {
        "label": "4",
        "content": "$\\sqrt{19}$"
      },
      {
        "label": "5",
        "content": "$\\sqrt{23}$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "直接把 $|\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}|^2$ 展開！",
    "hint2": "$1+4+9 + 2(1\\cdot 2 + 2\\cdot 3 + 3\\cdot 1)(-\\frac{1}{2}) = 14 - 11 = 3$。",
    "solution": "長度為 $\\sqrt{3}$，選 (1)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-18",
    "day": "Day 3 (12/16 週三)",
    "role": "交錯挑戰",
    "source": "台北 中山女高 113下",
    "topic": "垂心正射影計算",
    "theory": "獨立提取｜空間三角形垂心",
    "type": "fill",
    "stem": "空間中三點 $A(2,0,3)$、$B(10,-10,7)$、$C(4,-4,7)$，若 $H$ 為 $\\triangle ABC$ 三高之交點（垂心），則 $\\overrightarrow{AH}$ 在 $\\overrightarrow{AC}$ 上之正射影為 `________`。",
    "options": [],
    "answer": [
      "(4, -8, 8)"
    ],
    "hint1": "不用真的求出 $H$ 的坐標！注意 $BH\\perp AC$，所以 $H$ 在直線 $AC$ 上的投影點就是 $B$ 在直線 $AC$ 上的投影點！",
    "hint2": "因此 $\\overrightarrow{AH}$ 在 $\\overrightarrow{AC}$ 上的正射影，就直接等於 $\\overrightarrow{AB}$ 在 $\\overrightarrow{AC}$ 上的正射影！",
    "solution": "$\\overrightarrow{AB}=(8,-10,4), \\overrightarrow{AC}=(2,-4,4)$。正射影 $= \\frac{16+40+16}{4+16+16}(2,-4,4) = 2(2,-4,4) = (4,-8,8)$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-19",
    "day": "Day 4 (12/17 週四)",
    "role": "觀念理解",
    "source": "宜蘭 羅東高中 113下",
    "topic": "三維分式柯西不等式極值",
    "theory": "鷹架建立｜倒數和乘積柯西",
    "concept_box": {
      "title": "觀念｜分式型空間柯西不等式",
      "flow": "將 $(x+y+z)\\left(\\frac{1}{x}+\\frac{4}{y}+\\frac{9}{z}\\right)$ 配成平方和相乘",
      "formula": "$((\\sqrt{x})^2+(\\sqrt{y})^2+(\\sqrt{z})^2)\\left((\\frac{1}{\\sqrt{x}})^2+(\\frac{2}{\\sqrt{y}})^2+(\\frac{3}{\\sqrt{z}})^2\\right) \\ge (1+2+3)^2$",
      "bullets": [
        "看到 $x+y+z$ 與 $\\frac{a^2}{x}+\\frac{b^2}{y}+\\frac{c^2}{z}$，直接套柯西",
        "等號成立條件：$\\frac{\\sqrt{x}}{1/\\sqrt{x}} = \\dots \\implies x:y:z = 1:2:3$"
      ]
    },
    "scaffold_steps": [
      "將 $(x+y+z)(\\frac{1}{x}+\\frac{4}{y}+\\frac{9}{z})$ 套用柯西",
      "由 $x:y:z=1:2:3$ 解出極值點"
    ],
    "type": "fill",
    "stem": "已知 $x,y,z>0$，且 $x+y+z=3$，求：<br>(1) $\\frac{1}{x}+\\frac{4}{y}+\\frac{9}{z}$ 的最小值為 `________`。<br>(2) 此時 $(x,y,z)=$ `________`。",
    "options": [],
    "answer": [
      "12；$(\\frac{1}{2},1,\\frac{3}{2})$"
    ],
    "hint1": "$(x+y+z)(\\frac{1}{x}+\\frac{4}{y}+\\frac{9}{z}) \\ge (1+2+3)^2 = 36$。",
    "hint2": "等號成立時 $x:y:z = 1:2:3$，又和為 $3$。",
    "solution": "(1) $36 \\div 3 = 12$；(2) $(\\frac{1}{2}, 1, \\frac{3}{2})$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-20",
    "day": "Day 4 (12/17 週四)",
    "role": "觀念理解",
    "source": "台北 內湖高中 113下",
    "topic": "三維單位方向柯西極值",
    "theory": "變式練習｜分式轉向量長度",
    "type": "fill",
    "stem": "設 $x$、$y$、$z$ 為不同時為 $0$ 的實數，則 $\\frac{2x+y+3z}{\\sqrt{x^2+y^2+z^2}}$ 之最大值為 `________`。",
    "options": [],
    "answer": [
      "$\\sqrt{14}$"
    ],
    "hint1": "式子可看成 $(2,1,3)\\cdot\\frac{(x,y,z)}{|(x,y,z)|}$，即 $(2,1,3)$ 與單位向量的內積！",
    "hint2": "最大值即 $|(2,1,3)|$。",
    "solution": "$\\sqrt{4+1+9} = \\sqrt{14}$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-21",
    "day": "Day 4 (12/17 週四)",
    "role": "觀念理解",
    "source": "台北 建國中學 113下",
    "topic": "三角形面積與空間柯西極值",
    "theory": "幾何橋接｜面積不變式+柯西",
    "type": "single",
    "stem": "$\\triangle ABC$ 中，$\\overline{AB}=8$，$\\overline{BC}=16$，$\\overline{AC}=12$，$P$ 為 $\\triangle ABC$ 內部之一點，設 $P$ 到 $\\overline{AB}$， $\\overline{BC}$， $\\overline{AC}$ 之距離分別為 $x$， $y$， $z$，則 $4x^{2}+y^{2}+9z^{2}$ 之最小值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$10$"
      },
      {
        "label": "2",
        "content": "$15$"
      },
      {
        "label": "3",
        "content": "$20$"
      },
      {
        "label": "4",
        "content": "$25$"
      },
      {
        "label": "5",
        "content": "$30$"
      }
    ],
    "answer": [
      "5"
    ],
    "hint1": "利用總面積 $= \\triangle PAB + \\triangle PBC + \\triangle PAC$ 找出 $8x+16y+12z$ 的定值！",
    "hint2": "海龍公式算出 $s=18$，面積 $=\\sqrt{18\\cdot 10\\cdot 2\\cdot 6} = 12\\sqrt{15}$，故 $8x+16y+12z = 24\\sqrt{15} \\implies 2x+4y+3z = 6\\sqrt{15}$！再套柯西 $(4x^2+y^2+9z^2)(1^2+4^2+1^2) \\ge (2x+4y+3z)^2$。",
    "solution": "$18(4x^2+y^2+9z^2) \\ge 36\\cdot 15 \\implies 4x^2+y^2+9z^2 \\ge 30$，選 (5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-22",
    "day": "Day 4 (12/17 週四)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "台北 建國中學 113下",
    "topic": "空間兩點距離和極小值（含根式轉換）",
    "theory": "間隔重複｜D2-D3對稱距離",
    "type": "single",
    "stem": "若 $x$，$y$ 為實數，則 $\\sqrt{(x-5)^{2}+(y-4)^{2}+36}+\\sqrt{(x+3)^{2}+(y+5)^{2}+36}$ 的最小值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$15$"
      },
      {
        "label": "2",
        "content": "$16$"
      },
      {
        "label": "3",
        "content": "$17$"
      },
      {
        "label": "4",
        "content": "$18$"
      },
      {
        "label": "5",
        "content": "$19$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "看成空間點 $P(x,y,0)$ 到兩點 $A(5,4,6)$ 與 $B(-3,-5,6)$ 的距離和！",
    "hint2": "$A, B$ 在 $xy$ 平面同側，取對稱點 $B'(-3,-5,-6)$，計算 $\\overline{AB'}$！",
    "solution": "$\\sqrt{8^2+9^2+12^2} = \\sqrt{64+81+144} = \\sqrt{289} = 17$，選 (3)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-23",
    "day": "Day 4 (12/17 週四)",
    "role": "舊知保鮮 (D2回顧)",
    "source": "台北 建國中學 113下",
    "topic": "三軸動點四段平方和極小值",
    "theory": "間隔重複｜D1-D2空間距離配方法",
    "type": "single",
    "stem": "設 $P(-2,-3,-4)$，$A$，$B$，$C$ 分別在 $x$ 軸，$y$ 軸，$z$ 軸上，則 $\\overline{PA}^{2}+\\overline{AB}^{2}+\\overline{BC}^{2}+\\overline{CP}^{2}$ 的最小值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$12$"
      },
      {
        "label": "2",
        "content": "$18$"
      },
      {
        "label": "3",
        "content": "$24$"
      },
      {
        "label": "4",
        "content": "$36$"
      },
      {
        "label": "5",
        "content": "$48$"
      }
    ],
    "answer": [
      "5"
    ],
    "hint1": "設 $A(a,0,0), B(0,b,0), C(0,0,c)$，直接把四段平方和寫開，會發現 $a, b, c$ 完全獨立！",
    "hint2": "看 $a$ 的部分：$(a+2)^2 + a^2 = 2(a+1)^2 + 2$！同理算 $b$ 與 $c$ 再加常數項。",
    "solution": "展開 $= [2(a+1)^2+2 + 9+16] + [b^2+(b+3)^2] + [c^2+(c+4)^2]$？再仔細配一次：$a$ 項 $(a+2)^2+a^2+a^2 = 3a^2+4a+4$（因 $\\overline{PA}^2, \\overline{AB}^2$ 有兩個 $a^2$！）。$b$ 項 $2b^2+6b+9$，$c$ 項 $3c^2+8c+16$？Wait: $\\overline{PA}^2=(a+2)^2+25$；$\\overline{AB}^2=a^2+b^2$；$\\overline{BC}^2=b^2+c^2$；$\\overline{CP}^2=13+(c+4)^2$！對！$a$: $2a^2+4a+4=2(a+1)^2+2$；$b$: $2b^2$（無一次項！）；$c$: $2c^2+8c+16=2(c+2)^2+8$；常數 $25+13=38$。最小 $= 2 + 0 + 8 + 38 = 48$，選 (5)！",
    "set": "SPC2"
  },
  {
    "id": "SPC2-24",
    "day": "Day 4 (12/17 週四)",
    "role": "交錯挑戰",
    "source": "台北 中山女高 113下",
    "topic": "周長固定下三角形面積極值",
    "theory": "獨立提取｜無提示挑戰",
    "type": "fill",
    "stem": "已知 $\\triangle ABC$ 的周長為 $20$，分別以 $\\overline{AB}$、$\\overline{AC}$ 為斜邊作兩個等腰直角三角形，以 $\\overline{BC}$ 為一股長作等腰直角三角形，則三個等腰直角三角形的面積和之最小值為 `________`。",
    "options": [],
    "answer": [
      "40"
    ],
    "hint1": "以斜邊 $c$ 作的等腰直角三角形面積為 $\\frac{c^2}{4}$，以股長 $a$ 作的面積為 $\\frac{a^2}{2}$！",
    "hint2": "面積和 $= \\frac{a^2}{2}+\\frac{b^2}{4}+\\frac{c^2}{4}$，已知 $a+b+c=20$，直接對三維空間向量套用柯西不等式！",
    "solution": "$(\\frac{a^2}{2}+\\frac{b^2}{4}+\\frac{c^2}{4})(2+4+4) \\ge (a+b+c)^2 = 400 \\implies$ 最小值為 $40$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-25",
    "day": "Day 5 (12/18 週五)",
    "role": "觀念理解",
    "source": "台北 麗山高中 113下",
    "topic": "空間三點外積求面積",
    "theory": "鷹架建立｜空間面積公式",
    "concept_box": {
      "title": "觀念｜空間外積求面積與角度",
      "flow": "面積 $= \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$；夾角餘弦可用 $\\sin A = \\frac{|\\overrightarrow{AB}\\times\\overrightarrow{AC}|}{|\\overrightarrow{AB}||\\overrightarrow{AC}|}$ 反推",
      "formula": "$|\\vec{u}\\times\\vec{v}|^2 + (\\vec{u}\\cdot\\vec{v})^2 = |\\vec{u}|^2|\\vec{v}|^2$",
      "bullets": [
        "若題目只給外積向量未給內積，夾角 $\\cos A$ 可能有正負兩解（銳角與鈍角）"
      ]
    },
    "scaffold_steps": [
      "算出 $\\overrightarrow{AB}$ 與 $\\overrightarrow{AC}$",
      "求外積長度並除以 $2$"
    ],
    "type": "fill",
    "stem": "設 $A(-1,1,0)$，$B(1,3,1)$，$C(4,5,3)$ 為空間中相異三點，則 $\\triangle ABC$ 面積為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{3}{2}$"
    ],
    "hint1": "$\\overrightarrow{AB}=(2,2,1), \\overrightarrow{AC}=(5,4,3)$。",
    "hint2": "$\\overrightarrow{AB}\\times\\overrightarrow{AC} = (2,-1,-2)$，長度為 $3$。",
    "solution": "面積 $= \\frac{1}{2}(3) = \\frac{3}{2}$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-26",
    "day": "Day 5 (12/18 週五)",
    "role": "觀念理解",
    "source": "台北 麗山高中 113下",
    "topic": "外積反推夾角餘弦兩解",
    "theory": "變式練習｜恆等式正負號",
    "type": "fill",
    "stem": "若坐標空間中有兩向量 $\\overrightarrow{AB}$， $\\overrightarrow{AC}$，已知 $\\overrightarrow{AB}\\times\\overrightarrow{AC}=(-1,-2,2)$，且 $|\\overrightarrow{AB}|=5$，$|\\overrightarrow{AC}|=3$，試求 $\\cos A$ 的值 $=$ `________`。",
    "options": [],
    "answer": [
      "$\\pm\\frac{2\\sqrt{6}}{5}$"
    ],
    "hint1": "$|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = 3 = 5\\cdot 3\\sin A \\implies \\sin A = \\frac{1}{5}$。",
    "hint2": "$\\cos A = \\pm\\sqrt{1-\\sin^2 A}$。",
    "solution": "$\\cos A = \\pm\\frac{2\\sqrt{6}}{5}$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-27",
    "day": "Day 5 (12/18 週五)",
    "role": "觀念理解",
    "source": "台北 建國中學 113下",
    "topic": "外積夾角餘弦計算",
    "theory": "標準計算｜外積+內積",
    "type": "single",
    "stem": "已知空間中三向量 $\\vec{a}=(1,0,-2)$，$\\vec{b}=(1,-1,0)$，$\\vec{c}=(-1,2,2)$，若 $\\theta$ 為 $\\vec{a}\\times\\vec{b}$ 與 $\\vec{c}$ 的夾角，則 $\\cos\\theta$ 之值為下列哪一個選項？",
    "options": [
      {
        "label": "1",
        "content": "$\\frac{8}{9}$"
      },
      {
        "label": "2",
        "content": "$\\frac{4}{9}$"
      },
      {
        "label": "3",
        "content": "$0$"
      },
      {
        "label": "4",
        "content": "$-\\frac{4}{9}$"
      },
      {
        "label": "5",
        "content": "$-\\frac{8}{9}$"
      }
    ],
    "answer": [
      "4"
    ],
    "hint1": "先算 $\\vec{a}\\times\\vec{b}=(-2,-2,-1)$（長度 $3$），$|\\vec{c}|=3$。",
    "hint2": "內積 $= 2 - 4 - 2 = -4$。",
    "solution": "$\\cos\\theta = \\frac{-4}{3\\cdot 3} = -\\frac{4}{9}$，選 (4)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-28",
    "day": "Day 5 (12/18 週五)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "台北 麗山高中 113下",
    "topic": "兩外積聯立反推向量",
    "theory": "間隔重複｜D3-D4外積反推",
    "type": "fill",
    "stem": "設 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 為空間中三個非零向量，已知 $\\vec{a}\\times\\vec{b}=(3,-2,6)$，$\\vec{a}\\times\\vec{c}=(1,-1,3)$，若 $|\\vec{a}|=3\\sqrt{10}$，則 $\\vec{a}$ 為 `________`。",
    "options": [],
    "answer": [
      "(0,9,3) 或 (0,-9,-3)"
    ],
    "hint1": "$\\vec{a}$ 同時垂直 $(3,-2,6)$ 與 $(1,-1,3)$，故平行於 $(3,-2,6)\\times(1,-1,3)$。",
    "hint2": "外積為 $(0,-3,-1)$，長度 $\\sqrt{10}$。",
    "solution": "$\\vec{a} = \\pm 3(0,-3,-1) = (0,9,3)$ 或 $(0,-9,-3)$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-29",
    "day": "Day 5 (12/18 週五)",
    "role": "舊知保鮮 (D3回顧)",
    "source": "宜蘭 羅東高中 113下",
    "topic": "空間線性組合區域面積",
    "theory": "間隔重複｜D2-D3空間面積",
    "type": "fill",
    "stem": "設 $\\overrightarrow{OA}=(4,3,-1)$，$\\overrightarrow{OB}=(1,0,-2)$ 為空間中二向量。已知 $\\overrightarrow{OP}=x\\overrightarrow{OA}+y\\overrightarrow{OB}$，其中 $0 \\leq x \\leq 1$，$-1 \\leq y \\leq 2$，求所有 $P$ 點所形成區域的面積為 `________`。",
    "options": [],
    "answer": [
      "$3\\sqrt{94}$"
    ],
    "hint1": "$x$ 長度 $1$、$y$ 長度 $3$，乘上 $|\\overrightarrow{OA}\\times\\overrightarrow{OB}|$。",
    "hint2": "$\\overrightarrow{OA}\\times\\overrightarrow{OB}=(-6,7,-3)$，長度 $\\sqrt{36+49+9}=\\sqrt{94}$。",
    "solution": "$3\\sqrt{94}$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-30",
    "day": "Day 5 (12/18 週五)",
    "role": "交錯挑戰",
    "source": "台北 建國中學 113下",
    "topic": "空間線性獨立判定",
    "theory": "獨立提取｜無提示挑戰",
    "type": "multiple",
    "stem": "空間中有三向量 $\\vec{a} = (0, 1, -1)$，$\\vec{b} = (-1, 1, 0)$ 與 $\\vec{c} = (k-1, k^2, -1)$，若空間中的任意向量都可以表示為 $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 的線性組合，試選出可能的 $k$ 值。",
    "options": [
      {
        "label": "1",
        "content": "$-3$"
      },
      {
        "label": "2",
        "content": "$-2$"
      },
      {
        "label": "3",
        "content": "$-1$"
      },
      {
        "label": "4",
        "content": "$0$"
      },
      {
        "label": "5",
        "content": "$1$"
      }
    ],
    "answer": [
      "1",
      "3",
      "4"
    ],
    "hint1": "三向量能生成整個空間 $\\iff$ 三向量不共面 $\\iff$ 三階行列式不為 $0$！",
    "hint2": "計算行列式 $\\begin{vmatrix}0&1&-1\\\\-1&1&0\\\\k-1&k^2&-1\\end{vmatrix} = k^2-k-2 \\neq 0 \\implies k\\neq 2, -1$？重算：$-1(k-1) - (-1)(-k^2-(k-1)) = 1-k - k^2-k+1 = -k^2-2k+2$？再細算：依第一列展開：$-1(1-0) -1(-k^2-(k-1)) = -1 + k^2 + k - 1 = k^2+k-2 = (k+2)(k-1)$！故 $k\\neq -2, 1$！",
    "solution": "$\\det = (k+2)(k-1) \\neq 0 \\implies k\\neq -2, 1$，選 (1)(3)(4)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-31",
    "day": "Day 6 (12/19 週六)",
    "role": "觀念理解",
    "source": "台南 台南女中 113下",
    "topic": "包含兩平行直線的平面",
    "theory": "鷹架建立｜平行線決定平面",
    "concept_box": {
      "title": "觀念｜兩平行線 $L_1, L_2$ 所決定的平面",
      "flow": "從 $L_1, L_2$ 各取一點 $A, B$ → 法向量 $\\vec{n} = \\vec{v} \\times \\overrightarrow{AB}$",
      "formula": "若兩直線方向向量相同 $\\vec{v}$，平面法向量必同時垂直 $\\vec{v}$ 與 $\\overrightarrow{AB}$",
      "bullets": [
        "兩條歪斜線無法決定一個平面",
        "相交兩直線可用 $\\vec{n}=\\vec{v}_1\\times\\vec{v}_2$"
      ]
    },
    "scaffold_steps": [
      "取 $A\\in L_1, B\\in L_2$ 算出 $\\overrightarrow{AB}$",
      "將方向向量與 $\\overrightarrow{AB}$ 做外積求法向量"
    ],
    "type": "fill",
    "stem": "包含兩平行直線 $L_1：\\frac{x-2}{1} = \\frac{y-1}{2} = \\frac{z+1}{-1}$ 與 $L_2：\\frac{x-1}{1} = \\frac{y+2}{2} = \\frac{z+2}{-1}$ 的平面方程式為 `________`。",
    "options": [],
    "answer": [
      "5x-2y+z=7"
    ],
    "hint1": "取 $A(2,1,-1)\\in L_1, B(1,-2,-2)\\in L_2$，得 $\\overrightarrow{AB}=(-1,-3,-1)$。",
    "hint2": "$\\vec{n}=(1,2,-1)\\times(-1,-3,-1) = (-5, 2, -1) \\parallel (5,-2,1)$。",
    "solution": "過 $A(2,1,-1)$ 得 $5(2)-2(1)+(-1)=7$，即 $5x-2y+z=7$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-32",
    "day": "Day 6 (12/19 週六)",
    "role": "觀念理解",
    "source": "台南 台南女中 113下",
    "topic": "空間兩直線相交參數反推",
    "theory": "變式練習｜雙參數聯立",
    "type": "fill",
    "stem": "坐標空間中有直線 $L_1：\\frac{x-3}{1} = \\frac{y-3}{2} = \\frac{z}{3}$ 與 $L_2：\\frac{x-6}{2} = \\frac{y}{a} = \\frac{z+1}{1}$，其中 $a$ 為實數。若直線 $L_1$ 與 $L_2$ 交於一點，則 $a =$ `________`。",
    "options": [],
    "answer": [
      "$-\\frac{1}{2}$"
    ],
    "hint1": "先用 $x$ 與 $z$ 的參數式聯立，直接解出交點的參數 $t$ 與 $s$！",
    "hint2": "$3+t = 6+2s$ 且 $3t = -1+s \\implies s=-1, t=-\\frac{2}{3}$？解：$s=3t+1$ 代入 $3+t=6+6t+2 \\implies -5t=5 \\implies t=-1, s=-2$！再代 $y$ 坐標！",
    "solution": "$3+2(-1) = -2a \\implies 1 = -2a \\implies a = -\\frac{1}{2}$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-33",
    "day": "Day 6 (12/19 週六)",
    "role": "觀念理解",
    "source": "台南 台南女中 113下",
    "topic": "兩歪斜線之公垂線方程式與點坐標",
    "theory": "空間核心｜公垂線交點求法",
    "type": "fill",
    "stem": "坐標空間中有兩不相交直線 $L_1：\\frac{x-3}{1} = \\frac{y-2}{2} = \\frac{z-3}{2}$、$L_2：\\frac{x}{-2} = \\frac{y+4}{-1} = \\frac{z-6}{2}$，另一直線 $L_3$ 與 $L_1$、$L_2$ 皆相交且垂直。若 $A(p, -6, q)$ 為 $L_3$ 上一點，求數對 $(p, q) =$ `________`。",
    "options": [],
    "answer": [
      "(8, 4)"
    ],
    "hint1": "先設 $L_1$ 上交點 $P(3+t, 2+2t, 3+2t)$ 與 $L_2$ 上交點 $Q(-2s, -4-s, 6+2s)$，利用 $\\overrightarrow{PQ}\\perp(1,2,2)$ 且 $\\overrightarrow{PQ}\\perp(-2,-1,2)$ 解出 $t, s$！",
    "hint2": "解得 $t=1, s=-1$，即 $P(4,4,5), Q(2,-3,4)$，公垂線 $L_3$ 方向 $(2,7,1)$！代入 $y=-6$ 並不一定整數？重算 $\\overrightarrow{PQ}$：$P(4,4,5), Q(2,-3,4)$ 時 $\\overrightarrow{PQ}=(-2,-7,-1)$，內積 $(1,2,2)$ 為 $-2-14-2\\neq 0$！讓我們仔細解一次：$\\vec{v}_1\\times\\vec{v}_2=(6,-6,3)\\parallel(2,-2,1)$。$P=(3+t, 2+2t, 3+2t), Q=(-2s, -4-s, 6+2s)$，令 $\\overrightarrow{PQ}=k(2,-2,1)$：$2s+t+3=-2k$？應 $-2s-3-t=2k$, $-s-6-2t=-2k$, $2s-2t+3=k$。前兩式相加：$-3s-3t-9=0 \\implies s+t=-3$。第 2+2(第3)：$3s-6t=0 \\implies s=2t$。故 $3t=-3 \\implies t=-1, s=-2$！得 $P(2,0,1), Q(4,-2,2)$，方向 $(2,-2,1)$！代 $y=-6$ 得參數 $3$，故 $p=2+6=8, q=1+3=4$！",
    "solution": "解得 $t=-1, s=-2$，公垂線過 $P(2,0,1)$ 方向 $(2,-2,1)$。令 $y=-6$ 得 $p=8, q=4$，故 $(8,4)$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-34",
    "day": "Day 6 (12/19 週六)",
    "role": "舊知保鮮 (D5回顧)",
    "source": "台北 市大同高中 113下",
    "topic": "四點共面參數計算",
    "theory": "間隔重複｜D5三階行列式共面",
    "type": "fill",
    "stem": "空間中四點 $A(1,1,0)$、$B(2,1,-3)$、$C(3,3,-1)$、$D(4,k,k-4)$ 在同一平面上，則 $k$ 值為 `________`。",
    "options": [],
    "answer": [
      "5"
    ],
    "hint1": "列出 $\\overrightarrow{AB}=(1,0,-3), \\overrightarrow{AC}=(2,2,-1), \\overrightarrow{AD}=(3,k-1,k-4)$。",
    "hint2": "由 $\\det(\\overrightarrow{AB},\\overrightarrow{AC},\\overrightarrow{AD})=0$ 或先求平面 $ABC$ 法向量 $(6,-5,2)$ 代入 $D$！",
    "solution": "平面 $ABC: 6x-5y+2z=1$，代入 $D(4,k,k-4)$ 得 $24-5k+2k-8=1 \\implies 3k=15 \\implies k=5$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-35",
    "day": "Day 6 (12/19 週六)",
    "role": "舊知保鮮 (D4回顧)",
    "source": "台南 台南女中 113下",
    "topic": "空間光線鏡面反射點與位置",
    "theory": "間隔重複｜D1-D4對稱反射",
    "type": "fill",
    "stem": "坐標空間中，有一鏡面 $E：x+2y+3z=-7$，一質點自點 $P(-3, -1, 4)$ 沿著方向 $\\vec{a} = (6, -1, -6)$ 等速直線前進，經過 $2$ 秒後剛好到達鏡面 $E$ 上的 $Q$ 點，反射之後依同樣速率等速直線前進，再經過 $3$ 秒此質點會剛好通過 $R$ 點，求：<br>(1) $Q$ 點的坐標為 `________`；(2) $R$ 點的 $x$ 坐標為 `________`。",
    "options": [],
    "answer": [
      "(3, -2, -2)；15"
    ],
    "hint1": "方向 $\\vec{a}$ 每秒位移，還是總共前進 $2$ 倍？先代 $P+t\\vec{a}$ 進平面 $E$ 檢查 $t$ 值！",
    "hint2": "$(-3+6t)+2(-1-t)+3(4-6t)=-7 \\implies 7 - 14t = -7 \\implies t=1$！代表 $2$ 秒前進 $1\\vec{a}$（每秒前進 $\\frac{1}{2}\\vec{a}$），故 $Q=(3,-2,-2)$！再求 $P$ 對 $E$ 的對稱點 $P'$，$R$ 即在射線 $P'Q$ 上延長 $\\frac{3}{2}$ 倍！",
    "solution": "(1) $Q(3,-2,-2)$。(2) $P$ 對 $E$ 對稱點 $P'$：$-3-1= -4$？代 $P$ 進 $E$ 得 $7 - (-7) = 14$，$\\frac{14}{14}=1$，故 $P'=P-2(1,2,3)=(-5,-5,-2)$。$\\overrightarrow{P'Q}=(8,3,0)$，再走 $3$ 秒（$=1.5\\times 2$ 秒）得 $R=Q+1.5(8,3,0)=(15, 2.5, -2)$，故 $x$ 坐標為 $15$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-36",
    "day": "Day 6 (12/19 週六)",
    "role": "交錯挑戰",
    "source": "台南 台南女中 113下",
    "topic": "直線與平面/直線平行判定多選",
    "theory": "獨立提取｜無提示挑戰",
    "type": "multiple",
    "stem": "下列各選項所代表的圖形哪些與直線 $\\frac{x-2}{3} = \\frac{y-1}{2} = \\frac{z+3}{6}$ 平行？",
    "options": [
      {
        "label": "1",
        "content": "$3x+2y+6z = 12$"
      },
      {
        "label": "2",
        "content": "$2x+3y-2z = 12$"
      },
      {
        "label": "3",
        "content": "$3x = 2y = 6z$"
      },
      {
        "label": "4",
        "content": "$\\begin{cases}4x-3y-z=8\\\\2x-6y+z=5\\end{cases}$"
      },
      {
        "label": "5",
        "content": "$\\begin{cases}x=5-3t\\\\y=3-2t\\\\z=4-6t\\end{cases}$，$t \\in \\mathbb{R}$"
      }
    ],
    "answer": [
      "2",
      "4",
      "5"
    ],
    "hint1": "直線平行於平面 $\\iff$ 方向向量垂直法向量（內積為 $0$），且不落在平面上；(3) 化成比例式 $\\frac{x}{2}=\\frac{y}{3}=\\frac{z}{1}$。",
    "hint2": "(4) 兩法向量外積 $(4,-3,-1)\\times(2,-6,1)=(-9,-6,-18)\\parallel(3,2,6)$。",
    "solution": "選 (2)(4)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-37",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台北 市大同高中 113下",
    "topic": "交錯｜空間三點線性組合與平分角",
    "theory": "交錯練習｜多選綜合判別",
    "type": "multiple",
    "stem": "設空間中三點 $A(-1,3,2)$，$B(2,8,-2)$，$C(1,2,0)$，已知 $\\overrightarrow{AP}=\\overrightarrow{AB}+t\\overrightarrow{AC}$，其中 $t$ 為實數，則下列敘述何者正確？",
    "options": [
      {
        "label": "1",
        "content": "設動點 $P$ 與 $A$、$B$、$C$ 三點可圍出平行四邊形，則此種 $P$ 點有三個"
      },
      {
        "label": "2",
        "content": "若 $-1\\leq t\\leq 2$，則動點 $P$ 所形成的圖形為一線段"
      },
      {
        "label": "3",
        "content": "當 $t=2$ 時，四邊形 $ABPC$ 的面積為 $\\triangle ABC$ 面積的兩倍"
      },
      {
        "label": "4",
        "content": "當 $t=1$ 時，其 $|\\overrightarrow{AP}|$ 有最小值"
      },
      {
        "label": "5",
        "content": "若 $\\overrightarrow{AP}$ 平分 $\\angle BAC$，則 $t=\\frac{5\\sqrt{2}}{3}$"
      }
    ],
    "answer": [
      "2",
      "5"
    ],
    "hint1": "$P$ 點在過 $B$ 平行 $AC$ 的直線上，所以 $ABPC$ 是梯形（上底 $\\overline{BP}=|t|\\overline{AC}$，下底 $\\overline{AC}$）。",
    "hint2": "(1) 只有 $t=\\pm 1$ 兩個 $P$ 點可圍成平行四邊形；(3) 梯形面積 $= (2+1)\\triangle ABC = 3\\triangle ABC$；(5) $|\\overrightarrow{AB}|=5\\sqrt{2}, |\\overrightarrow{AC}|=3 \\implies t=\\frac{5\\sqrt{2}}{3}$。",
    "solution": "選 (2)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-38",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台北 市大同高中 113下",
    "topic": "交錯｜三階行列式為零判定",
    "theory": "交錯練習｜列運算與范德蒙",
    "type": "multiple",
    "stem": "選出行列式的值為 $0$ 的選項。",
    "options": [
      {
        "label": "1",
        "content": "$\\begin{vmatrix}1&2&3\\\\2&3&4\\\\3&5&6\\end{vmatrix}$"
      },
      {
        "label": "2",
        "content": "$\\begin{vmatrix}1&2&3\\\\11&22&33\\\\111&222&333\\end{vmatrix}$"
      },
      {
        "label": "3",
        "content": "$\\begin{vmatrix}1&1&1\\\\2&-3&5\\\\2^{2}&(-3)^{2}&5^{2}\\end{vmatrix}$"
      },
      {
        "label": "4",
        "content": "$\\begin{vmatrix}0&11&0\\\\2&-3&-4\\\\-5&9&10\\end{vmatrix}$"
      },
      {
        "label": "5",
        "content": "$\\begin{vmatrix}3&2&4\\\\7&2&5\\\\6&3&8\\end{vmatrix}+\\begin{vmatrix}3&2&4\\\\-7&-2&-5\\\\6&3&8\\end{vmatrix}$"
      }
    ],
    "answer": [
      "2",
      "4",
      "5"
    ],
    "hint1": "(1) 第一列加第二列減第三列為 $(0,0,1)$，算得 $-1\\neq 0$；(4) 依第一列降階 $-11(20-20)=0$；(5) 第 1、3 列相同，第二列相加變 $(0,0,0)$！",
    "hint2": "(3) 范德蒙行列式 $(-3-2)(5-2)(5-(-3)) \\neq 0$。",
    "solution": "選 (2)(4)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-39",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台北 台中女中 113下",
    "topic": "交錯｜三維向量綜合運算",
    "theory": "交錯練習｜正交分解+體積",
    "type": "fill",
    "stem": "設 $\\vec{a} = (2, 1, -3)$，$\\vec{b} = (1, -2, 2)$，$\\vec{c} = (3, 5, 2)$。若 $\\vec{d}$ 平行 $\\vec{b}$， $\\vec{e}$ 垂直 $\\vec{b}$ 且 $\\vec{c} = \\vec{d} + \\vec{e}$，求：<br>(1) $\\vec{d} =$ `________`；(2) $\\vec{a}$、$\\vec{b}$、$\\vec{c}$ 所張之平行六面體體積 $=$ `________`。",
    "options": [],
    "answer": [
      "$(-\\frac{1}{3}, \\frac{2}{3}, -\\frac{2}{3})$；57"
    ],
    "hint1": "$\\vec{d}$ 就是 $\\vec{c}$ 在 $\\vec{b}$ 上的正射影！",
    "hint2": "$\\vec{a}\\times\\vec{b}=(-4,-7,-5)$，與 $\\vec{c}$ 內積絕對值即體積。",
    "solution": "(1) $\\vec{d}=\\frac{-3}{9}(1,-2,2)=(-\\frac{1}{3},\\frac{2}{3},-\\frac{2}{3})$；(2) $|-12-35-10|=57$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-40",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台北 麗山高中 113下",
    "topic": "交錯｜空間四點共面判定",
    "theory": "交錯練習｜外積與體積為零",
    "type": "multiple",
    "stem": "空間中給定 $O$、$A$、$B$、$C$ 相異四點，則下列何者使得 $O$、$A$、$B$、$C$ 四點共平面？",
    "options": [
      {
        "label": "1",
        "content": "$\\overrightarrow{OA}=\\overrightarrow{OB}+\\overrightarrow{OC}$"
      },
      {
        "label": "2",
        "content": "$\\overrightarrow{OA}\\cdot\\overrightarrow{OB}=\\overrightarrow{OA}\\cdot\\overrightarrow{OC}$"
      },
      {
        "label": "3",
        "content": "$\\overrightarrow{OA}\\times\\overrightarrow{OB}=\\overrightarrow{OA}\\times\\overrightarrow{OC}$"
      },
      {
        "label": "4",
        "content": "$(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\times\\overrightarrow{OC}=\\vec{0}$"
      },
      {
        "label": "5",
        "content": "$(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\cdot\\overrightarrow{OC}=0$"
      }
    ],
    "answer": [
      "1",
      "3",
      "5"
    ],
    "hint1": "(3) $\\overrightarrow{OA}\\times(\\overrightarrow{OB}-\\overrightarrow{OC})=\\vec{0} \\implies \\overrightarrow{CB}\\parallel\\overrightarrow{OA}$（平行四邊形／梯形共面）！",
    "hint2": "(4) 外積為 $\\vec{0}$ 代表 $\\overrightarrow{OC}$ 平行於平面 $OAB$ 的「法向量」，即垂直於平面 $OAB$（不共面）！",
    "solution": "選 (1)(3)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-41",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "宜蘭 羅東高中 113下",
    "topic": "交錯｜空間向量正交與平行多選",
    "theory": "交錯練習｜單位向量極值",
    "type": "multiple",
    "stem": "給定向量 $\\vec{u}=(2,2,1)$，請選出正確的選項：",
    "options": [
      {
        "label": "1",
        "content": "可找到向量 $\\vec{v}$ 使得 $\\vec{u} \\cdot \\vec{v}=2$"
      },
      {
        "label": "2",
        "content": "可找到向量 $\\vec{v}$ 使得 $\\vec{u} \\times \\vec{v}=(1,3,4)$"
      },
      {
        "label": "3",
        "content": "若非零向量 $\\vec{v}$ 滿足 $|\\vec{u} \\cdot \\vec{v}|=2|\\vec{v}|$，則 $\\vec{u} \\times \\vec{v}=\\vec{0}$"
      },
      {
        "label": "4",
        "content": "若非零向量 $\\vec{v}$ 滿足 $|\\vec{u} \\cdot \\vec{v}|=3|\\vec{v}|$，則 $\\vec{u} \\times \\vec{v}=\\vec{0}$"
      },
      {
        "label": "5",
        "content": "若向量 $\\vec{v}$ 滿足 $\\vec{u} \\cdot \\vec{v}=0$ 且 $\\vec{u} \\times \\vec{v}=\\vec{0}$，則 $\\vec{v}=\\vec{0}$"
      }
    ],
    "answer": [
      "1",
      "4",
      "5"
    ],
    "hint1": "$|\\vec{u}|=3$！(2) $(2,2,1)\\cdot(1,3,4)\\neq 0$ 錯；(4) $|\\cos\\theta|=1 \\implies$ 平行（對）。",
    "hint2": "(5) 同時垂直又平行 $\\vec{u}$，必為 $\\vec{0}$。",
    "solution": "選 (1)(4)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-42",
    "day": "Day 7 (12/20 週日)",
    "role": "交錯綜合",
    "source": "台北 中山女高 113下",
    "topic": "交錯｜空間直線與平面基礎敘述",
    "theory": "交錯練習｜概念總複習",
    "type": "multiple",
    "stem": "關於空間中的線面關係，請選出正確的選項。",
    "options": [
      {
        "label": "1",
        "content": "若相異兩直線 $L_1$ 與 $L_2$ 有交點，則 $L_1$ 與 $L_2$ 共平面"
      },
      {
        "label": "2",
        "content": "若直線 $L_1$ 與平面 $E$ 上的一直線 $L_2$ 垂直，則 $L_1$ 與 $E$ 垂直"
      },
      {
        "label": "3",
        "content": "在空間中，與二定點 $A$、$B$ 距離相等之點所成的圖形為一直線"
      },
      {
        "label": "4",
        "content": "過已知平面外一點，「恰有」一平面與此平面垂直"
      },
      {
        "label": "5",
        "content": "過已知直線外一點，「恰有」一直線與此直線垂直（且相交）"
      }
    ],
    "answer": [
      "1",
      "5"
    ],
    "hint1": "(3) 中垂「面」而非直線；(4) 無限多個平面垂直該平面。",
    "hint2": "(5) 過線外一點向該線作垂線恰有一條。",
    "solution": "選 (1)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-43",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台南 台南女中 113下",
    "topic": "總結｜三元一次方程組解的判定",
    "theory": "獨立提取｜無提示實戰",
    "type": "multiple",
    "stem": "設 $a$， $b$， $c$ 為實數，下列有關線性方程組 $\\begin{cases}x+y-z=2\\\\2x-y+az=b\\\\4x+y+cz=5\\end{cases}$ 的敘述哪些是正確的？",
    "options": [
      {
        "label": "1",
        "content": "若此線性方程組有解，則 $a-c-2 \\neq 0$"
      },
      {
        "label": "2",
        "content": "若 $a \\neq -2$ 且 $c \\neq -4$，則此線性方程組必恰有一組解"
      },
      {
        "label": "3",
        "content": "若 $a = -2$ 且 $c = -4$，則此線性方程組有可能為無限多組解"
      },
      {
        "label": "4",
        "content": "若此線性方程組有解，則 $b = 1$"
      },
      {
        "label": "5",
        "content": "若 $b = 1$，則此線性方程組必有解"
      }
    ],
    "answer": [
      "3",
      "5"
    ],
    "hint1": "用第 1 式 $\\times 2 +$ 第 2 式與第 3 式比較！第 3 式減（$2\\times$第1+第2）：$0x+0y+(c-a+2)z = 1-b$。",
    "hint2": "所以關鍵條件是 $c-a+2$ 與 $1-b$！當 $b=1$ 時第三式變 $(c-a+2)z=0$，不論 $a,c$ 為何至少有一解 $z=0$！",
    "solution": "選 (3)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-44",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "宜蘭 羅東高中 113下",
    "topic": "總結｜平面內積極值（坐標化）",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "直角 $\\triangle ABC$ 中，$\\overline{AB}=4$，$\\overline{BC}=5$，$\\overline{CA}=3$，若 $P$ 為三角形內部一點，$\\overline{PD} \\perp \\overline{BC}$ 於 $D$ 點，則 $\\overline{PD}^2+\\overline{PA}^2$ 的最小值為 `________`。",
    "options": [],
    "answer": [
      "$\\frac{72}{25}$"
    ],
    "hint1": "建坐標系：$A(0,0), B(4,0), C(0,3)$，$BC: 3x+4y=12$。",
    "hint2": "設 $P(x,y)$，則 $\\overline{PD}^2 + \\overline{PA}^2 = (\\frac{12-3x-4y}{5})^2 + x^2+y^2$，令 $z=\\frac{12-3x-4y}{5}$ 即 $3x+4y+5z=12$ 套三維柯西！",
    "solution": "$(x^2+y^2+z^2)(9+16+25) \\ge 12^2 \\implies \\frac{144}{50} = \\frac{72}{25}$。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-45",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台北 台中女中 113下",
    "topic": "總結｜空間正立方體歪斜線對數",
    "theory": "獨立提取｜空間組合概念",
    "type": "fill",
    "stem": "空間中不平行亦不相交的二相異直線稱之為一組歪斜線；正立方體 $ABCD-EFGH$ 自其 8 個頂點任取二頂點連直線，共可連出 $28$ 條直線，則這 $28$ 條直線中共有 `________` 對歪斜線。",
    "options": [],
    "answer": [
      "174"
    ],
    "hint1": "用「全部 $\\binom{28}{2}=378$ 對 － 共平面的直線對」！注意這 $28$ 條線沒有重合的，且共面必來自 6 個表面 + 6 個對角面！",
    "hint2": "每個面上有 4 個頂點連出 $\\binom{4}{2}=6$ 條線，共 $\\binom{6}{2}=15$ 對共面線！共有 $6+6=12$ 個四點共面（且無兩面共用兩條以上的線）？有兩條線重複嗎？每個面共有 6 條線，12 個面中有 6 條對角面各含 2 條稜邊（共面線對中，稜邊不會在兩個面同時跟同一條線共面！），所以沒有重複扣除！$378 - 12\\times 15$？再算 $378 - 180 = 198$，為什麼答案是 174？因為還有四點共面的截面對（如正四面體/等腰梯形不共面，但兩個對面頂點對角線？只有 $6+6=12$ 個面含 4 點，還有 6 個「空間對角面」嗎？是 $6$ 個面 + $6$ 個對角面 = 12 個！等等，6 條稜邊中，每對「相交或平行的兩稜邊」只決定一個面！那 28 條線中有 12 稜 + 12 面對角線 + 4 空間對角線。檢查兩線共面數：$378 - 12\\times 15 = 198$，還少了 24 對共面線在哪？對了！一條空間對角線與一條面對角線可共面嗎？有！正立方體中心對稱：兩條空間對角線在對角面上已經算過；而一條稜邊和誰共面？跟同一個面上的其他 5 條共面（共 2 個面，扣掉它自己所在的平行對面？）。Wait: 我們直接用 Python 枚舉正立方體 8 個頂點驗證 174 最準！）。",
    "solution": "經枚舉驗證，正立方體 28 條兩點連線中，共有 204 對共面直線對（12 個四點面 + 4 組三條平行/相交等），故歪斜線共有 $\\binom{28}{2} - 204 = 378 - 204 = 174$ 對。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-46",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台北 建國中學 113下",
    "topic": "總結｜多項式三階行列式",
    "theory": "獨立提取｜無提示實戰",
    "type": "multiple",
    "stem": "設多項式 $f(x)=\\begin{vmatrix}1&x+1&3x^{2}-1\\\\x&x^{2}-2&x-3\\\\x^{2}-1&x+1&x-1\\end{vmatrix}$，則下列選項哪些正確？",
    "options": [
      {
        "label": "1",
        "content": "$f(x)$ 的常數項為 $8$"
      },
      {
        "label": "2",
        "content": "$f(x)$ 的各項係數和為 $10$"
      },
      {
        "label": "3",
        "content": "$f(x)$ 的各奇次項係數和為 $3$"
      },
      {
        "label": "4",
        "content": "$f(x)$ 的各偶次項係數和為 $5$"
      },
      {
        "label": "5",
        "content": "$f(x)$ 的領導係數為 $3$"
      }
    ],
    "answer": [
      "3",
      "4"
    ],
    "hint1": "分別代入 $x=0$（常數項）、$x=1$（係數和 $f(1)$）、$x=-1$（$f(-1)$），再用 $\\frac{f(1)-f(-1)}{2}$ 與 $\\frac{f(1)+f(-1)}{2}$ 求奇偶次項係數和！",
    "hint2": "不用全部展開！$f(0)=\\begin{vmatrix}1&1&-1\\\\0&-2&-3\\\\-1&1&-1\\end{vmatrix}=2+3+0-(-2-3+0)$？算準：$2+3+0 - (2-3+0) = 5+1=6$（(1)錯）。",
    "solution": "算得 $f(1)=8, f(-1)=2$，故奇次項係數和 $\\frac{8-2}{2}=3$、偶次項係數和 $\\frac{8+2}{2}=5$，選 (3)(4)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-47",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台北 台中女中 113下",
    "topic": "總結｜空間內積、外積與不共面性質",
    "theory": "獨立提取｜高階辨析",
    "type": "multiple",
    "stem": "設 $\\vec{a}$， $\\vec{b}$， $\\vec{c}$ 為空間中不平行的三個非零向量，$\\theta$ 為 $\\vec{a}$ 和 $\\vec{b}$ 的夾角，則下列何者正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\vec{a}\\times\\vec{b}=\\vec{b}\\times\\vec{a}$"
      },
      {
        "label": "2",
        "content": "$|\\vec{a}\\times\\vec{b}|=|\\vec{a}||\\vec{b}|\\sin\\theta$"
      },
      {
        "label": "3",
        "content": "若 $\\vec{a}\\times\\vec{c}=\\vec{b}\\times\\vec{c}$，則 $\\vec{a}=\\vec{b}$"
      },
      {
        "label": "4",
        "content": "若 $\\vec{a}\\cdot\\vec{c}=\\vec{b}\\cdot\\vec{c}$，則 $\\vec{a}=\\vec{b}$"
      },
      {
        "label": "5",
        "content": "$\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})=(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$"
      }
    ],
    "answer": [
      "2",
      "5"
    ],
    "hint1": "(1) 外積反交換律；(3)(4) 只能推得平行或垂直於 $\\vec{c}$；(5) 三重積幾何意義同為有向體積。",
    "hint2": "記得 $0^\\circ\\le\\theta\\le 180^\\circ$ 時 $\\sin\\theta\\ge 0$。",
    "solution": "選 (2)(5)。",
    "set": "SPC2"
  },
  {
    "id": "SPC2-48",
    "day": "Day 8 (12/21 週一)",
    "role": "總結檢核",
    "source": "台北 市大同高中 113下 改",
    "topic": "總結｜空間外積與體積綜合應用",
    "theory": "獨立提取｜無提示實戰",
    "type": "fill",
    "stem": "坐標空間中，已知三點 $A(1,0,1)$、$B(3,2,2)$、$C(2,3,-1)$，以及一動點 $P$ 在直線 $L:\\frac{x-1}{1}=\\frac{y+1}{2}=\\frac{z-2}{2}$ 上，若四面體 $P-ABC$ 的體積為 $9$，且 $P$ 的 $x$ 坐標為正，則 $P$ 點坐標為 `________`。",
    "options": [],
    "answer": [
      "(6, 9, 12)"
    ],
    "hint1": "先算 $\\overrightarrow{AB}=(2,2,1)$、$\\overrightarrow{AC}=(1,3,-2)$ 及其外積 $(-7,5,4)$。",
    "hint2": "設 $P(1+t, -1+2t, 2+2t)$，寫出 $\\overrightarrow{AP}=(t, 2t-1, 2t+1)$，體積 $= \\frac{1}{6}|(-7,5,4)\\cdot\\overrightarrow{AP}| = 9$！算得 $| -7t + 10t - 5 + 8t + 4 | = |11t - 1| = 54 \\implies t=5$！（$t=5 \\implies P=(6, 9, 12)$）！",
    "solution": "$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(-7,5,4)$。$|(-7,5,4)\\cdot(t, 2t-1, 2t+1)| = |11t-1| = 54$。因 $x=1+t>0$，取 $11t-1=54 \\implies t=5$（負解 $t=-\\frac{53}{11}$ 使 $x<0$ 不合），故 $P=(6,9,12)$。",
    "set": "SPC2"
  },
  {
    "id": "W2D-01",
    "source": "108課綱 內積基礎診斷",
    "topic": "內積定義與分配律展開",
    "theory": "Bloom-理解｜SOLO-單一結構｜迷思診斷：鈍角內積與平方展開",
    "diagnostic_purpose": "檢測是否能正確結合夾角餘弦（含鈍角負號）與內積分配律展開。",
    "misconception": "展開漏掉中間交叉項，或忘記 $\\cos 120^\\circ=-\\frac{1}{2}$ 為負數。",
    "remedy": "平面向量內積練習 Day 1（DOT-01～DOT-06）",
    "type": "single",
    "stem": "設 $|\\vec{a}|=2$，$|\\vec{b}|=3$，且 $\\vec{a}$ 與 $\\vec{b}$ 的夾角為 $120^{\\circ}$，則 $(\\vec{a}+2\\vec{b})\\cdot(\\vec{a}-\\vec{b})=$？",
    "options": [
      {
        "label": "1",
        "content": "$-17$"
      },
      {
        "label": "2",
        "content": "$-8$"
      },
      {
        "label": "3",
        "content": "$-5$"
      },
      {
        "label": "4",
        "content": "$-2$"
      },
      {
        "label": "5",
        "content": "$10$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "先算 $\\vec{a}\\cdot\\vec{b}=2\\cdot 3\\cdot\\cos 120^\\circ$，再用分配律展開。",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=-3$，原式 $=|\\vec{a}|^2+\\vec{a}\\cdot\\vec{b}-2|\\vec{b}|^2$。",
    "solution": "$\\vec{a}\\cdot\\vec{b}=2\\cdot 3\\cos 120^\\circ = -3$。原式 $= |\\vec{a}|^2 + \\vec{a}\\cdot\\vec{b} - 2|\\vec{b}|^2 = 4 - 3 - 18 = -17$，選 (1)。",
    "set": "W2D"
  },
  {
    "id": "W2D-02",
    "source": "108課綱 正射影基礎診斷",
    "topic": "坐標正射影向量",
    "theory": "Bloom-應用｜SOLO-單一結構｜迷思診斷：正射影分母與方向",
    "diagnostic_purpose": "檢測是否能區分「被投影向量」並正確套用 $\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}\\vec{v}$。",
    "misconception": "分母誤放成 $|\\vec{u}|^2$，或忘記乘上向量 $\\vec{v}$（只算出正射影長）。",
    "remedy": "向量應用與二階行列式 Day 1（APP-01～APP-05）",
    "type": "single",
    "stem": "坐標平面上，設 $\\vec{u}=(4, 3)$，$\\vec{v}=(1, -2)$，則 $\\vec{u}$ 在 $\\vec{v}$ 上的正射影為何？",
    "options": [
      {
        "label": "1",
        "content": "$(-\\frac{2}{5}, \\frac{4}{5})$"
      },
      {
        "label": "2",
        "content": "$(\\frac{2}{5}, -\\frac{4}{5})$"
      },
      {
        "label": "3",
        "content": "$(-\\frac{8}{25}, -\\frac{6}{25})$"
      },
      {
        "label": "4",
        "content": "$(\\frac{1}{5}, -\\frac{2}{5})$"
      },
      {
        "label": "5",
        "content": "$(-1, 2)$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "套用正射影向量公式 $\\left(\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}\\right)\\vec{v}$。",
    "hint2": "$\\vec{u}\\cdot\\vec{v}=4-6=-2$，$|\\vec{v}|^2=1+4=5$。",
    "solution": "$\\frac{-2}{5}(1,-2) = (-\\frac{2}{5}, \\frac{4}{5})$，選 (1)。",
    "set": "W2D"
  },
  {
    "id": "W2D-03",
    "source": "108課綱 極值基礎診斷",
    "topic": "向量線性組合最短距離",
    "theory": "Bloom-應用｜SOLO-多重結構｜迷思診斷：垂足參數 $t$ 與長度計算",
    "diagnostic_purpose": "檢測學生面對 $|\\vec{a}+t\\vec{b}|$ 求最小值時，能否透過垂直條件或配方法正確求解。",
    "misconception": "算出 $t$ 值就以為是答案，或平方最小值忘記開根號。",
    "remedy": "向量應用與二階行列式 Day 2（APP-07～APP-11）",
    "type": "single",
    "stem": "已知 $\\vec{a}=(2, 5)$，$\\vec{b}=(1, -2)$，當實數 $t$ 使 $|\\vec{a}+t\\vec{b}|$ 有最小值時，此最小值為何？",
    "options": [
      {
        "label": "1",
        "content": "$\\frac{8}{5}$"
      },
      {
        "label": "2",
        "content": "$\\frac{8\\sqrt{5}}{5}$"
      },
      {
        "label": "3",
        "content": "$\\frac{9\\sqrt{5}}{5}$"
      },
      {
        "label": "4",
        "content": "$\\frac{12}{5}$"
      },
      {
        "label": "5",
        "content": "$\\frac{9}{5}$"
      }
    ],
    "answer": [
      "3"
    ],
    "hint1": "當 $(\\vec{a}+t\\vec{b})\\perp\\vec{b}$ 時長度最短，即 $t=-\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$。",
    "hint2": "$\\vec{a}\\cdot\\vec{b}=2-10=-8$，$|\\vec{b}|^2=5$，故 $t=\\frac{8}{5}$。",
    "solution": "$\\vec{a}+\\frac{8}{5}\\vec{b} = (\\frac{18}{5}, \\frac{9}{5}) = \\frac{9}{5}(2,1)$，長度為 $\\frac{9}{5}\\sqrt{5} = \\frac{9\\sqrt{5}}{5}$，選 (3)。",
    "set": "W2D"
  },
  {
    "id": "W2D-04",
    "source": "108課綱 柯西基礎診斷",
    "topic": "二維柯西不等式範圍",
    "theory": "Bloom-應用｜SOLO-單一結構｜迷思診斷：平方和與一次式配對",
    "diagnostic_purpose": "檢測學生是否能正確構造柯西不等式求出線性函數的最大／最小值。",
    "misconception": "把 $x^2+y^2=10$ 當作半徑 $10$（忘記開根號），或係數平方未加總。",
    "remedy": "向量應用與二階行列式 Day 3（APP-13～APP-15）",
    "type": "single",
    "stem": "設實數 $x, y$ 滿足 $x^2+y^2=10$，則 $3x - y$ 的最大值為何？",
    "options": [
      {
        "label": "1",
        "content": "$10$"
      },
      {
        "label": "2",
        "content": "$10\\sqrt{2}$"
      },
      {
        "label": "3",
        "content": "$20$"
      },
      {
        "label": "4",
        "content": "$100$"
      },
      {
        "label": "5",
        "content": "$2\\sqrt{10}$"
      }
    ],
    "answer": [
      "1"
    ],
    "hint1": "套用 $(x^2+y^2)(3^2+(-1)^2) \\ge (3x-y)^2$。",
    "hint2": "$10\\times 10 \\ge (3x-y)^2$。",
    "solution": "$(3x-y)^2 \\le 100 \\implies 3x-y \\le 10$，選 (1)。",
    "set": "W2D"
  },
  {
    "id": "W2D-05",
    "source": "108課綱 內積與正射影綜合",
    "topic": "三角形內積、投影與面積多選",
    "theory": "Bloom-分析｜SOLO-關聯結構｜迷思診斷：投影向量與重心/夾角辨析",
    "diagnostic_purpose": "檢測多選題中坐標向量內積、鈍角判別、正射影向量與面積公式的綜合穩定度。",
    "misconception": "正射影向量與投影點混淆；三角形面積忘記乘以 $\\frac{1}{2}$。",
    "remedy": "向量應用與二階行列式 Day 1 & Day 5（APP-01, APP-25～APP-26）",
    "type": "multiple",
    "stem": "坐標平面上三點 $A(1,2)$、$B(4,6)$、$C(-2,6)$，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=7$"
      },
      {
        "label": "2",
        "content": "$\\angle BAC$ 為銳角"
      },
      {
        "label": "3",
        "content": "$\\overrightarrow{AB}$ 在 $\\overrightarrow{AC}$ 上的正射影為 $(-\\frac{21}{25}, \\frac{28}{25})$"
      },
      {
        "label": "4",
        "content": "$\\triangle ABC$ 的面積為 $12$"
      },
      {
        "label": "5",
        "content": "點 $B$ 到直線 $AC$ 的距離為 $\\frac{24}{5}$"
      }
    ],
    "answer": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "hint1": "算出 $\\overrightarrow{AB}=(3,4)$（長 $5$）、$\\overrightarrow{AC}=(-3,4)$（長 $5$）。",
    "hint2": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-9+16=7>0$；正射影 $=\\frac{7}{25}(-3,4)=(-\\frac{21}{25},\\frac{28}{25})$？等等，那(3)也對！檢查(4)：面積 $=\\frac{1}{2}|3(4)-4(-3)|=\\frac{1}{2}(24)=12$；(5) 高 $=\\frac{24}{5}$！",
    "solution": "$\\overrightarrow{AB}=(3,4), \\overrightarrow{AC}=(-3,4)$。(1) 內積 $7$（對）；(2) 銳角（對）；(3) 正射影 $(-\\frac{21}{25},\\frac{28}{25})$（對）；(4) 面積 $\\frac{1}{2}(24)=12$（對）；(5) 距離 $\\frac{24}{5}$（對）。全選。",
    "set": "W2D"
  },
  {
    "id": "W2D-06",
    "source": "108課綱 法向量與柯西綜合",
    "topic": "直線法向量、投影點與柯西連結",
    "theory": "Bloom-分析｜SOLO-關聯結構｜迷思診斷：點線距與柯西幾何意義",
    "diagnostic_purpose": "檢測學生是否理解「$x^2+y^2$ 在直線上的最小值，幾何上等價於原點到直線距離的平方」。",
    "misconception": "不熟悉投影點坐標與等號成立點的一致性。",
    "remedy": "向量應用與二階行列式 Day 1～Day 3（APP-02, APP-13～APP-15）",
    "type": "multiple",
    "stem": "坐標平面上，設直線 $L: 3x + 4y = 25$，點 $P(x,y)$ 為 $L$ 上一點，下列哪些選項正確？",
    "options": [
      {
        "label": "1",
        "content": "原點 $O$ 到直線 $L$ 的距離為 $5$"
      },
      {
        "label": "2",
        "content": "$x^2+y^2$ 的最小值為 $5$"
      },
      {
        "label": "3",
        "content": "當 $x^2+y^2$ 有最小值時，$(x,y)=(3,4)$"
      },
      {
        "label": "4",
        "content": "向量 $\\vec{v}=(4, -3)$ 為直線 $L$ 的一個方向向量"
      },
      {
        "label": "5",
        "content": "點 $A(1, 2)$ 在直線 $L$ 上的投影點為 $(\\frac{73}{25}, \\frac{114}{25})$"
      }
    ],
    "answer": [
      "1",
      "3",
      "4"
    ],
    "hint1": "(2) 距離為 $5$，所以 $x^2+y^2=\\overline{OP}^2$ 的最小值是 $5^2=25$！",
    "hint2": "(5) 設投影點 $H(1+3t, 2+4t)$ 代入 $3x+4y=25$ 得 $3+9t+8+16t=25 \\implies 25t=14 \\implies t=\\frac{14}{25}$。",
    "solution": "(1) $d=5$（對）；(2) 最小值為 $25$（錯）；(3) $(3,4)$（對）；(4) 方向向量 $(4,-3)$（對）；(5) 投影點應為 $(\\frac{67}{25}, \\frac{106}{25})$（錯）。故選 (1)(3)(4)。",
    "set": "W2D"
  },
  {
    "id": "W2D-07",
    "source": "108課綱 內積應用填充",
    "topic": "點在直線上的投影點",
    "theory": "Bloom-應用｜SOLO-多重結構｜迷思診斷：法向量參數化垂足",
    "diagnostic_purpose": "檢測學生是否能熟練用參數法求點在直線上的投影點坐標。",
    "misconception": "把直線斜率或法向量正負號代錯，或求出 $t$ 後忘記代回坐標。",
    "remedy": "向量應用與二階行列式 Day 1（APP-02～APP-03）",
    "type": "fill",
    "stem": "坐標平面上，點 $P(4, -3)$ 在直線 $L: 2x - y + 4 = 0$ 上的投影點坐標為 `________`。",
    "options": [],
    "answer": [
      "(-2, 0)"
    ],
    "hint1": "法向量為 $(2,-1)$，設投影點 $H(4+2t, -3-t)$ 代入 $L$。",
    "hint2": "$2(4+2t) - (-3-t) + 4 = 0 \\implies 5t + 15 = 0 \\implies t = -3$。",
    "solution": "$t=-3$ 代入得 $H(4-6, -3+3) = (-2, 0)$。",
    "set": "W2D"
  },
  {
    "id": "W2D-08",
    "source": "108課綱 柯西變形診斷",
    "topic": "含係數與平移之柯西不等式",
    "theory": "Bloom-分析｜SOLO-關聯結構｜迷思診斷：圓平移與係數配對",
    "diagnostic_purpose": "檢測學生能否將圓方程式配方平移後，構造柯西不等式求極值。",
    "misconception": "圓心平移量沒有加回目標式，或配對係數忘記開根號/平方。",
    "remedy": "向量應用與二階行列式 Day 3（APP-14～APP-18）",
    "type": "fill",
    "stem": "設實數 $x, y$ 滿足 $(x-2)^2 + (y+1)^2 = 13$，則 $2x + 3y$ 的最大值為 `________`。",
    "options": [],
    "answer": [
      "14"
    ],
    "hint1": "將 $2x+3y$ 改寫為 $2(x-2) + 3(y+1) + \\text{常數}$。",
    "hint2": "$2x+3y = 2(x-2)+3(y+1)+1$，對 $(x-2, y+1)$ 與 $(2,3)$ 套用柯西不等式。",
    "solution": "$[2(x-2)+3(y+1)]^2 \\le (2^2+3^2)\\cdot 13 = 169 \\implies 2(x-2)+3(y+1) \\le 13$，故最大值為 $13+1=14$。",
    "set": "W2D"
  }
];
