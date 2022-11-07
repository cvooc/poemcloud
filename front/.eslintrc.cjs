module.exports = {
  root: true, // 当前配置为根配置，将不再从上级文件夹查找配置
  parserOptions: {
    ecmaVersion: 2019,
    sourceType: 'module'
  },
  env: {
    browser: true, // 设置为所需检查的代码是在浏览器环境运行的
    node: true, // 设置为所需检查的代码是nodejs环境运行的
    es6: true // 设置所需检查代码为es6语法书写
  },
  plugins: ['svelte3'],
  overrides: [
    {
      files: ['*.svelte'],
      processor: 'svelte3/svelte3'
    }
  ],
  extends: ['eslint:recommended'],
  rules: {
    'accessor-pairs': 2, // 应同时设置setter和getter
    'array-bracket-newline': 0, // 数组方括号前后强制换行
    'array-bracket-spacing': [2, 'never'], // 不允许数组括号内的空格
    'array-callback-return': 0, // 对于数据相关操作函数比如reduce, map, filter等，callback必须有return
    'array-element-newline': 0, // 每个数组项是否独占一行
    'arrow-body-style': [0, 'as-needed'], // 禁止在箭头函数体的周围使用大括号 "always" 在函数体周围强制 "as-needed" 在没有大括号的地方可以省略（默认）"never" 在函数体周围不加任何大括号（限制箭头函数返回表达式的角色）
    'arrow-parens': 0, // 箭头函数的圆括号使用规则, 和preitter冲突故禁用
    'arrow-spacing': [2, { before: true, after: true }], // 箭头间距
    'block-scoped-var': 2, // 把var关键字看成块级作用域，防止变量提升导致的bug
    'block-spacing': [2, 'always'], // 块间距
    'brace-style': [1, '1tbs', { allowSingleLine: true }], // 大括号样式允许单行
    'callback-return': 0, // callback 之后必须立即 return
    'capitalized-comments': 0, // 注释的首字母应该大写, 老外规则禁掉
    'class-methods-use-this': 1, // class this
    'comma-dangle': [2, 'never'], // 逗号不使用悬挂
    'comma-spacing': [2, { before: false, after: true }], // 逗号间距
    'comma-style': [2, 'last'], // （默认）与数组元素，对象属性或变量声明在同一行之后和同一行需要逗号
    'computed-property-spacing': [2, 'never'], // 禁止或强制在计算属性中使用空格
    'consistent-return': 0, // 禁止函数在不同条件下返回不同类型的值
    'consistent-this': [1, 'that'], // 强制this别名为that
    'constructor-super': 2,
    'default-case': 0, // switch case语句里面一定需要default分支
    'dot-location': [2, 'property'], // 成员表达式中的点应与属性部分位于同一行
    'dot-notation': [0, { allowKeywords: false }], // 推荐.操作符
    'eol-last': 2, // 强制文件以换行符结束（LF）
    'for-direction': 2, // for循转方向出错
    'func-call-spacing': [2, 'never'], // 函数名和执行它的括号之间禁止有空格
    'func-name-matching': 2, // 把函数赋给变量或对象属性时，函数名和变量名或对象属性名必须一致
    'func-names': [1, 'never'], // 不允许匿名函数
    'func-style': [2, 'declaration', { allowArrowFunctions: true }], // 强制一致地使用 function 声明或表达式
    'generator-star-spacing': [2, { before: true, after: true }], // 生成器中'*'两侧都要有间距
    'getter-return': [2, { allowImplicit: false }], // getter必须有返回值，并且禁止返回值为undefined, 比如 return;
    'global-require': 0, // 所有调用require()都位于模块的顶层
    'guard-for-in': 0, // 需要约束 for-in, 存在冲突不建议启用
    'handle-callback-err': [1, '^(err|error)$'], // 必须处理第一个参数是err的回调
    'id-blacklist': 2, // id 黑名单
    'id-length': [2, { min: 1, max: 100 }], // 变量名长度限制
    'id-match': 2, // 限制变量名必须匹配指定的正则表达式
    'init-declarations': 0, // 变量必须在定义的时候赋值
    'jsx-quotes': [2, 'prefer-single'], // 强制在 JSX 属性中一致使用双引号或单引号 prefer-double(双引号) prefer-single(单引号)
    'key-spacing': [2, { beforeColon: false, afterColon: true }], // 强制在对象字面量属性中的键和值之间保持一致的间距
    'keyword-spacing': [2, { before: true, after: true }], // 关键字如if/function等的间距
    'line-comment-position': 0, // 不限制注释位置
    'linebreak-style': [0, 'windows'], // 换行符 window为 CRLF linux为 LF
    'lines-around-comment': [0, { beforeBlockComment: true, beforeLineComment: true }], // 注释前有一空行
    'max-depth': [1, { max: 4 }], // 强制可嵌套的块的最大深度
    'max-len': [0, { code: 180, ignoreUrls: true, ignoreComments: true, ignoreStrings: true, ignoreTemplateLiterals: true, ignoreRegExpLiterals: true }], // 单行最多允许160个字符, 对包含url的行不进行此限制
    'max-lines': [2, { max: 2000, skipComments: true, skipBlankLines: true }], // 限制单个文件最大行数
    'max-nested-callbacks': [1, { max: 4 }], // 强制回调函数最大嵌套深度
    'max-params': [2, 8], // 函数的形参不能多于8个
    'max-statements': [0, { max: 25 }], // 限制函数块中的语句数量
    'max-statements-per-line': [2, { max: 1 }], // 限制一行中的语句数量 "skipBlankLines": true 忽略纯粹由空白组成的线条 "skipComments": true 忽略仅包含注释的行
    'multiline-ternary': 0, // 三元表达式的换行规则
    'new-cap': [2, { newIsCap: true, capIsNew: false }], // 允许在没有new操作符的情况下调用大写启动的函数;（默认）要求new使用大写启动函数调用所有操作符
    'new-parens': 2, // JavaScript通过new关键字调用函数时允许省略括号
    'newline-per-chained-call': 0, // 链式调用必须换行
    'no-alert': 0, // 禁用 Alert
    'no-array-constructor': 1, // 不允许使用Array构造函数。除非要指定生成数组的长度
    'no-async-promise-executor': 1, // 禁止使用异步函数作为 Promise
    'no-await-in-loop': 0, // 禁止在循环中出现 await
    'no-bitwise': 0, // 禁止位运算
    'no-caller': 2, // 不允许使用arguments.callee和arguments.caller属性
    'no-case-declarations': 0, // 不允许在case语句中使用词法声明
    'no-catch-shadow': 2, // 禁止 catch 子句的参数与外层作用域中的变量同名
    'no-class-assign': 2, // 不允许修改类声明的变量
    'no-compare-neg-zero': 2, // 禁止与 -0 做比较
    'no-cond-assign': 2, // 条件语句的条件中不允许出现赋值运算符
    'no-confusing-arrow': [2, { allowParens: true }], // 禁止出现难以理解的箭头函数，除非用圆括号括起来
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off', // 只有开发环境可以使用console
    'no-const-assign': 2, // 不能修改使用const关键字声明的变量
    'no-constant-condition': [2, { checkLoops: false }], // 禁止使用常量作为判断条件
    'no-continue': 0, // 不允许continue语句, 应用if替代
    'no-control-regex': 0, // 不允许正则表达式中的控制字符
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off', // 只有开发环境可以使用debugger
    'no-delete-var': 2, // 不允许在变量上使用delete操作符
    'no-div-regex': 2, // 禁止使用看起来像除法的正则表达式
    'no-dupe-args': 2, // 不允许在函数声明或表达式中使用重复的参数名称
    'no-dupe-class-members': 2, // 不允许在类成员中使用重复的参数名称
    'no-dupe-keys': 2, // 不允许在对象文字中使用重复键
    'no-duplicate-case': 2, // 不允许在switch语句的case子句中使用重复的测试表达式
    'no-duplicate-imports': 2, // 禁止import重复模块
    'no-else-return': 0, // 禁止在 else 前有 return
    'no-empty': [1, { allowEmptyCatch: true }], // 不允许空语句块, 项目中有大量空catch(), 暂时屏蔽后续统一调整
    'no-empty-character-class': 2, // 不允许在正则表达式中使用空字符类
    'no-empty-function': 0, // 不允许使用空函数，除非在空函数里面给出注释说明, 暂时禁用后续代码验收时可启用
    'no-empty-pattern': 2, // 禁止使用空解构模式
    'no-eq-null': 0, // 禁用 if (foo === null) ,项目中目前部分地方 存在 (value === '' || value == undefined || value == null || isNaN(value)) 类代码, 系为了规避 value == 0, 0为有效值, 若开启本规则需对相应地方代码进行调整
    'no-eval': 2, // 不允许使用eval
    'no-ex-assign': 2, // 不允许在catch子句中重新分配例外
    'no-extend-native': 2, // 不允许直接修改内建对象的原型
    'no-extra-bind': 2, // 不允许不必要的函数绑定
    'no-extra-boolean-cast': 2, // 禁止不必要的布尔转换
    'no-extra-label': 2, // 禁止额外的 label
    'no-extra-parens': [2, 'functions'], // 仅在函数表达式附近禁止不必要的括号
    'no-extra-semi': 2, // 禁止额外的分号
    'no-fallthrough': 2, // 消除一个案件无意中掉到另一个案件
    'no-floating-decimal': 2, // 消除浮点小数点，并在数值有小数点但在其之前或之后缺少数字时发出警告
    'no-func-assign': 2, // 允许重新分配function声明
    'no-global-assign': 2, // 禁止对全局变量赋值
    'no-implicit-coercion': [0, { boolean: false, string: false }], // 强制类型转换
    'no-implicit-globals': 2, // 禁止隐式定义全局变量
    'no-implied-eval': 2, // 消除隐含eval()
    'no-inline-comments': 0, // 禁止行内注释
    'no-inner-declarations': [2, 'functions'], // 不允许function嵌套块中的声明
    'no-invalid-regexp': 2, // 不允许RegExp构造函数中的无效正则表达式字符串
    'no-invalid-this': 1, // this关键字出现在类和类对象之外
    'no-irregular-whitespace': 2, // 捕获无效的空格
    'no-iterator': 2, // 消除阴影变量声明
    'no-label-var': 2, // 禁止创建与范围内的变量共享名称的标签
    'no-labels': [2, { allowLoop: false, allowSwitch: false }], // 消除 JavaScript 中使用带标签的语句
    'no-lone-blocks': 2, // 消除脚本顶层或其他块中不必要的和可能混淆的块
    'no-lonely-if': 1, // 禁止 if 语句作为唯一语句出现在 else 语句块中
    'no-loop-func': 2, // 禁止循环中存在函数
    'no-magic-numbers': 0, // 禁止魔法数字
    'no-mixed-operators': [2, { groups: [['&&', '||']] }], // 禁止使用混合的逻辑判断，必须把不同的逻辑用圆括号括起来
    'no-mixed-requires': 2, // 相同类型的 require 必须放在一起
    'no-mixed-spaces-and-tabs': 2, // 不允许使用混合空格和制表符进行缩进
    'no-multi-assign': 2, // 禁止连等赋值
    'no-multi-spaces': 2, // 禁止在逻辑表达式，条件表达式，声明，数组元素，对象属性，序列和函数参数周围使用多个空格
    'no-multi-str': 2, // 防止使用多行字符串
    'no-multiple-empty-lines': [2, { max: 1, maxBOF: 0 }], // 最多一个空行
    'no-native-reassign': 2, // 不允许修改只读全局变量
    'no-negated-condition': 0, // 禁止 if 中出现否定表达式 !==
    'no-negated-in-lhs': 2, // 不允许在in表达式语句中对最左边的运算数使用取反操作
    'no-nested-ternary': 0, // 禁止使用嵌套的三元表达式
    'no-new': 0, // 禁止直接 new 一个类而不赋值
    'no-new-func': 2, // 禁止使用 new Function，比如 const expression = new Function('a', 'b', 'return a + b');
    'no-new-object': 2, // 不允许使用Object构造函数
    'no-new-require': 2, // 消除new require表达的使用
    'no-new-symbol': 2, // 防止Symbol与new 同时使用的意外错误
    'no-new-wrappers': 2, // 杜绝使用String，Number以及Boolean与new操作
    'no-obj-calls': 2, // 不允许调用Math，JSON和Reflect对象作为功能
    'no-octal': 2, // 不允许使用八进制文字
    'no-octal-escape': 2, // 不允许字符串文字中的八进制转义序列
    'no-param-reassign': 0, // 不推荐对 function 的参数进行重新赋值
    'no-path-concat': 2, // 防止 Node.js 中的目录路径字符串连接无效
    'no-plusplus': 0, // 禁止 ++ 和 --
    'no-process-env': 0, // 禁止使用 process.env.NODE_ENV
    'no-process-exit': 2, // 禁止使用 process.exit(0)
    'no-proto': 2, // 不允许使用__proto__属性
    'no-prototype-builtins': 2, // 禁止使用 hasOwnProperty, isPrototypeOf 或 propertyIsEnumerable  与 guard-for-in 规则冲突，且没有必要
    'no-redeclare': 2, // 消除在同一范围内具有多个声明的变量
    'no-regex-spaces': 2, // 在正则表达式文字中不允许有多个空格
    'no-restricted-globals': 2, // 禁用特定的全局变量
    'no-restricted-imports': 0, // 禁止 import 特定的模块
    'no-restricted-modules': 0, // 禁止使用特定的模块
    'no-restricted-properties': 0, // 禁止特定的对象属性
    'no-restricted-syntax': 0, // 禁止使用特定的语法
    'no-return-assign': [2, 'except-parens'], // 消除return陈述中的任务，除非用括号括起来
    'no-return-await': 0, // 禁止在 return 语句中使用await
    'no-script-url': 2, // 禁用 Script URL
    'no-self-assign': 2, // 消除自我分配
    'no-self-compare': 2, // 禁止比较变量与自身
    'no-sequences': 1, // 禁止使用逗号运算符
    'no-shadow': 0, // 禁止变量声明与外层作用域的变量同名
    'no-shadow-restricted-names': 2, // js关键字和保留字不能作为函数名或者变量名
    'no-spaced-func': 2, // 函数调用时 函数名与()之间不能有空格
    'no-sparse-arrays': 2, // 不允许稀疏数组文字
    'no-tabs': 2, // 禁止使用 tabs
    'no-template-curly-in-string': 1, // 禁止在常规字符串中出现模板字面量占位符语法
    'no-ternary': 0, // 禁止三元表达式
    'no-this-before-super': 2, // 在呼call前标记this/super关键字super()
    'no-throw-literal': 2, // 不允许抛出不可能是Error对象的文字和其他表达式
    'no-trailing-spaces': 2, // 不允许在行尾添加尾随空白
    'no-undef': 2, // 任何对未声明的变量的引用都会导致错误
    'no-undef-init': 2, // 消除初始化为undefined的变量声明
    'no-undefined': 2, // 禁止将undefined当成标志符
    'no-underscore-dangle': 0, // 标识符不能以_开头或结尾
    'no-unexpected-multiline': 2, // 不允许混淆多行表达式
    'no-unmodified-loop-condition': 2, // 查找循环条件内的引用，然后检查这些引用的变量是否在循环中被修改
    'no-unneeded-ternary': [2, { defaultAssignment: false }], // 不允许将条件表达式作为默认的分配模式
    'no-unreachable': 1, // 不允许可达代码return，throw，continue，和break语句后面还有语句。
    'no-unsafe-finally': 2, // 不允许return，throw，break，和continue里面的语句finally块
    'no-unsafe-negation': 2, // 禁止出现不安全的否定，如 for (!key in obj} {}，应该写为 for (!(key in obj)} {}
    'no-unused-expressions': 1, // 禁止出现未使用过的表达式
    'no-unused-vars': [0, { vars: 'all', args: 'none' }], // 消除未使用的变量，函数和函数的参数 vars: 'all' 检查所有变量的使用情况，包括全局范围内的变量。这是默认设置。 args: 'after-used' 只有最后一个参数必须使用。例如，这允许您为函数使用两个命名参数，并且只要您使用第二个参数，ESLint 就不会警告您第一个参数。这是默认设置。
    'no-use-before-define': [2, { functions: false }], // 变量使用之前必须进行定义，函数除外
    'no-useless-call': 2, // 标记使用情况，Function.prototype.call()并且Function.prototype.apply()可以用正常的函数调用来替代
    'no-useless-computed-key': 2, // 禁止不必要地使用计算属性键
    'no-useless-concat': 1, // 禁止出现没必要的字符串拼接，比如 'hello' + 'world'，可以直接写成'hello world'
    'no-useless-constructor': 2, // 在不改变类的工作方式的情况下安全地移除的类构造函数
    'no-useless-escape': 0, // 禁用不必要的转义字符
    'no-useless-rename': 2, // 禁止无效的重命名，如 import {a as a} from xxx
    'no-useless-return': 0, // 禁止多余的 return 语句, 该规则影响文件较多暂时屏蔽
    'no-var': 0, // 禁用var
    'no-void': 2, // 禁止使用void
    'no-warning-comments': 1, // 禁止注释中出现 TODO 或 FIXME，用这个来提醒开发者，写了 TODO 就一定要做完
    'no-whitespace-before-property': 2, // 如果对象的属性位于同一行上，不允许围绕点或在开头括号之前留出空白
    'no-with': 2, // 禁用with
    'nonblock-statement-body-position': 2, // 禁止 if 语句在没有花括号的情况下换行
    'object-curly-newline': [0, { multiline: true }], // 强制在花括号内使用一致的换行符
    'object-curly-spacing': [2, 'always', { objectsInObjects: true }], // 不允许以对象元素开始和/或以对象元素结尾的对象的大括号内的间距
    'object-property-newline': 0, // 强制将对象的属性放在不同的行上
    'object-shorthand': 0, // obj = { a: a } 必须转换成 obj = { a }
    'one-var': [2, { initialized: 'never' }], // 强制将变量声明为每个函数（对于var）或块（对于let和const）范围一起声明或单独声明。 initialized: 'never' 每个作用域要求多个变量声明用于初始化变量
    'one-var-declaration-per-line': [0, 'always'], // 变量申明必须每行一个
    'operator-assignment': [0, 'always'], // 必须使用 x = x + y 而不是 x += y "always" （默认）在可能的情况下需要赋值运算符速记 "never" 不允许赋值运算符速记
    'operator-linebreak': [2, 'after', { overrides: { '?': 'before', ':': 'before' } }], // 实施一致的换行
    'padded-blocks': [2, 'never'], // 在块内强制执行一致的空行填充
    'padding-line-between-statements': 2, // 限制语句之间的空行规则，比如变量定义完之后必须要空行
    'prefer-arrow-callback': [1, { allowNamedFunctions: true }], // 推荐使用箭头函数作为回调
    'prefer-const': 1, // 使用let关键字声明的变量，但在初始分配后从未重新分配变量，应改为const声明
    'prefer-destructuring': ['error', { object: false, array: false }], // 此规则强制使用解构而不是通过成员表达式访问属性。
    'prefer-numeric-literals': 2, // 必须使用 0b11111011 而不是 parseInt('111110111', 2)
    'prefer-promise-reject-errors': 0, // promise 的 reject 中必须传入 Error 对象，而不允许使用字面量
    'prefer-rest-params': 1, // 推荐rest运算符
    'prefer-spread': 1, // 推荐扩展运算符
    'prefer-template': 0, // 必须使用模板字符串来代替字符串拼接
    'require-atomic-updates': 0, // 禁止由于 await 或 yield的使用而可能导致出现竞态条件的赋值。
    'require-await': 0, // async函数里面必须有await
    'require-jsdoc': [0, { require: { FunctionDeclaration: true, MethodDefinition: false, ClassDeclaration: false, ArrowFunctionExpression: false } }], // 推荐jsdoc注释
    'rest-spread-spacing': [2, 'never'], // rest 空格
    'semi-spacing': [2, { before: false, after: true }], // 强制分号间隔
    'semi-style': [2, 'last'], // 分号必须写在行尾，禁止在行首出现
    'sort-imports': 0, // imports 必须按成员或别名按字母顺序排序
    'sort-keys': 0, // 对象字面量的键名必须按字母顺序排序
    'sort-vars': 0, // 变量声明必须按字母顺序排序
    'space-before-blocks': [2, 'always'], // 块必须至少有一个先前的空间
    'space-before-function-paren': 0, // 在(参数后面不允许任何空格
    'space-in-parens': [2, 'never'], // 禁止或要求（或）左边的一个或多个空格
    'space-infix-ops': 2, // 强制二元运算符左右各有一个空格
    'space-unary-ops': [2, { words: true, nonwords: false }], // words: true 如：new，delete，typeof，void，yield 左右必须有空格 // nonwords: false 一元运算符，如：-，+，--，++，!，!!左右不能有空格
    'spaced-comment': [2, 'always', { markers: ['global', 'globals', 'eslint', 'eslint-disable', '*package', '!', ','] }], // 注释开始后，此规则将强制间距的一致性//或/*
    'switch-colon-spacing': [2, { after: true, before: false }], // case 子句冒号前禁止有空格，冒号后必须有空格
    'symbol-description': 2, // require symbol description
    'template-curly-spacing': [0, 'never'], // 不允许大括号内的空格
    'template-tag-spacing': 2, // 模板字符串前后的空格规则
    'unicode-bom': 2, // 所有文件头禁止出现 BOM
    'use-isnan': 2, // 禁止比较时使用NaN，只能用isNaN()
    'valid-jsdoc': 0, // 注释必须符合 jsdoc 的规范
    'valid-typeof': 2, // 必须使用合法的typeof的值
    'vars-on-top': 0, // 要求所有的 var 声明出现在它们所在的作用域顶部
    'wrap-iife': [2, 'any'], // 立即执行函数表达式的小括号风格
    'wrap-regex': 0, // 正则表达式必须用圆括号括起来,和preitter冲突故屏蔽
    'yield-star-spacing': [2, 'both'], // 强制执行*周围 yield*表达式的间距，两侧都必须有空格
    // 'prettier/prettier': 'error',
    camelcase: [0, { properties: 'always' }], // 为属性强制执行驼峰命名
    complexity: [2, { max: 25 }], // 禁止函数 if ... else if ... else 的复杂度超过 20
    curly: [2, 'multi-line'], // 当一个块只包含一条语句时，不允许省略花括号。
    eqeqeq: ['off', 'always', { null: 'ignore' }], // 强制使用全等
    indent: [0, 2, { SwitchCase: 1, ignoredNodes: ['TemplateLiteral'] }], // 缩进风格
    quotes: [2, 'single', { avoidEscape: true, allowTemplateLiterals: true }], // avoidEscape: true 允许字符串使用单引号或双引号，只要字符串包含必须以其他方式转义的引号 ;allowTemplateLiterals: true 允许字符串使用反引号
    radix: 0, // parseInt必须指定第二个参数
    semi: [2, 'never'], // 不使用分号
    strict: [2, 'never'], // 禁用严格模式，禁止在任何地方出现 'use strict'
    yoda: [2, 'never'] // 推荐yoda表达式
  },
  settings: {
    // ...
  }
}
