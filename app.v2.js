(function(){
'use strict';

/* ============================================================
   1) نصوص الواجهة: كل كلمة هنا قابلة للتعديل من الإعدادات
   ============================================================ */
var TXT = {
  app_title:        ['سيستم البضاعة', 'اسم البرنامج اللي بيظهر في عنوان الصفحة'],
  app_sub:          ['إدارة البضاعة والطلبات والحساب', 'السطر الصغير تحت اسم المتجر فوق'],

  nav_home:         ['الرئيسية', 'اسم زرار الرئيسية في القائمة'],
  nav_orders:       ['الطلبات', 'اسم زرار الطلبات'],
  nav_stock:        ['المخزون', 'اسم زرار المخزون'],
  nav_pay:          ['التحصيل', 'اسم زرار التحصيل'],
  nav_exp:          ['المصاريف', 'اسم زرار المصاريف'],
  nav_rep:          ['التقارير', 'اسم زرار التقارير'],
  nav_out:          ['التوقعات', 'اسم زرار التوقعات'],
  nav_set:          ['الإعدادات', 'اسم زرار الإعدادات'],

  home_title:       ['نظرة سريعة على الشغل', 'عنوان أول كارت في الرئيسية'],
  kpi_sales:        ['صافي المبيعات', 'اسم الرقم اللي بيعرض إجمالي المبيعات'],
  kpi_sales_note:   ['بعد خصم المرتجعات', 'الوصف الصغير تحت رقم المبيعات'],
  kpi_profit:       ['صافي الربح', 'اسم الرقم اللي بيعرض الربح'],
  kpi_profit_note:  ['بعد التكلفة والعمولة والشحن والمصاريف', 'الوصف تحت رقم الربح'],
  kpi_paid:         ['المحصّل', 'اسم الرقم اللي بيعرض الفلوس اللي دخلت'],
  kpi_paid_note:    ['فلوس وصلت فعلًا', 'الوصف تحت رقم المحصّل'],
  kpi_due:          ['المتبقي عند العملاء', 'اسم الرقم اللي بيعرض الفلوس اللي لسه'],
  kpi_due_note:     ['مبيعات لسه ما اتحصلتش', 'الوصف تحت رقم المتبقي'],
  kpi_stock:        ['قيمة المخزون', 'اسم الرقم اللي بيعرض قيمة البضاعة اللي عندك'],
  kpi_stock_note:   ['بسعر التكلفة', 'الوصف تحت قيمة المخزون'],
  kpi_orders:       ['عدد الطلبات', 'اسم الرقم اللي بيعرض عدد الطلبات'],
  kpi_orders_note:  ['كل الطلبات المسجلة', 'الوصف تحت عدد الطلبات'],

  alerts:           ['تنبيهات محتاجة منك حاجة', 'عنوان كارت التنبيهات'],
  no_alerts:        ['مفيش تنبيهات دلوقتي، كل حاجة تمام', 'الرسالة لما مفيش أي تنبيه'],
  alert_low_t:      ['بضاعة قرّبت تخلص', 'عنوان تنبيه المخزون القليل'],
  alert_due_t:      ['طلبات لسه ما اتحصلتش', 'عنوان تنبيه المتبقي عند العملاء'],
  alert_ret_t:      ['مرتجعات لسه ما وصلتش', 'عنوان تنبيه المرتجعات'],
  last_orders:      ['آخر الطلبات', 'عنوان جدول آخر الطلبات في الرئيسية'],
  view_all:         ['شوف الكل', 'نص لينك عرض كل الطلبات'],
  first_steps:      ['ابدأ من هنا', 'عنوان كارت البداية لما البيانات فاضية'],
  first_steps_body: ['ضيف منتجاتك الأول في المخزون، وبعدين سجّل أول طلب. البرنامج بيحفظ لوحده في المتصفح، وبياناتك تفضل موجودة لما تقفل وتفتح تاني.', 'شرح خطوات البداية للمستخدم الجديد'],
  eq_title:         ['إزاي بنحسب الربح', 'عنوان شرح معادلة الربح'],
  eq_body:          ['الربح = صافي المبيعات − تكلفة البضاعة المباعة − عمولة المنصة − مصاريف الشحن − مصاريف أخرى − المصاريف العامة. كل رقم هنا جاي من اللي انت كتبته، ومفيش أي تقدير.', 'شرح معادلة الربح بالكامل'],

  orders_title:     ['الطلبات', 'عنوان شاشة الطلبات'],
  orders_new:       ['+ طلب جديد', 'زرار إضافة طلب جديد'],
  search_ph:        ['دوّر بكود الطلب أو اسم العميل أو المنتج', 'النص اللي بيظهر جوه خانة البحث'],
  f_all:            ['الكل', 'فلتر عرض كل الطلبات'],
  f_ship:           ['اتشحن', 'فلتر الطلبات المشحونة'],
  f_noship:         ['لسه ما اتشحنش', 'فلتر الطلبات اللي ما اتشحنتش'],
  f_coll:           ['اتحصّل', 'فلتر الطلبات المحصلة'],
  f_nocoll:         ['لسه ما اتحصّلش', 'فلتر الطلبات اللي فيها فلوس'],
  f_ret:            ['فيه مرتجع', 'فلتر الطلبات اللي فيها مرتجع'],
  th_code:          ['كود الطلب', 'عنوان عمود كود الطلب'],
  th_date:          ['التاريخ', 'عنوان عمود التاريخ'],
  th_prod:          ['المنتج', 'عنوان عمود المنتج'],
  th_qty:           ['الكمية', 'عنوان عمود الكمية'],
  th_price:         ['سعر البيع', 'عنوان عمود سعر البيع للقطعة'],
  th_total:         ['صافي البيع', 'عنوان عمود إجمالي البيع بعد المرتجع'],
  th_paid:          ['المحصّل', 'عنوان عمود المبلغ المحصل'],
  th_due:           ['المتبقي', 'عنوان عمود المبلغ المتبقي'],
  th_ship:          ['الشحن', 'عنوان عمود حالة الشحن'],
  th_coll:          ['التحصيل', 'عنوان عمود حالة التحصيل'],
  th_ret:           ['مرتجع', 'عنوان عمود المرتجع'],
  th_act:           ['إجراءات', 'عنوان عمود الأزرار'],
  th_platform:      ['المنصة', 'عنوان عمود المنصة'],
  th_customer:      ['العميل', 'عنوان عمود اسم العميل'],
  act_edit:         ['تعديل', 'زرار تعديل الطلب'],
  act_del:          ['حذف', 'زرار حذف الطلب'],
  act_ship:         ['علّم كمتشحن', 'زرار تعليم الطلب كمتشحن'],
  act_collect:      ['تحصيل الكل', 'زرار تحصيل كل المبلغ'],
  empty_orders:     ['مفيش طلبات لسه', 'رسالة لما مفيش طلبات'],
  empty_orders_body:['أول ما تسجل طلب هتلاقيه هنا مع حسابه كامل.', 'شرح تحت رسالة مفيش طلبات'],

  of_new:           ['طلب جديد', 'عنوان نموذج إضافة طلب'],
  of_edit:          ['تعديل الطلب', 'عنوان نموذج تعديل طلب'],
  fld_code:         ['كود الطلب', 'اسم خانة كود الطلب'],
  fld_date:         ['تاريخ الطلب', 'اسم خانة التاريخ'],
  fld_platform:     ['المنصة', 'اسم خانة المنصة (أمازون/جوميا)'],
  fld_product:      ['المنتج', 'اسم خانة اختيار المنتج'],
  fld_qty:          ['الكمية', 'اسم خانة عدد القطع'],
  fld_price:        ['سعر البيع للقطعة', 'اسم خانة سعر بيع القطعة'],
  fld_cost:         ['تكلفة القطعة', 'اسم خانة تكلفة شراء القطعة'],
  fld_commission:   ['عمولة المنصة', 'اسم خانة عمولة أمازون أو جوميا'],
  fld_ship_cost:    ['مصاريف الشحن', 'اسم خانة مصاريف شحن الطلب'],
  fld_other:        ['مصاريف أخرى للطلب', 'اسم خانة أي مصاريف تانية على الطلب'],
  fld_customer:     ['اسم العميل', 'اسم خانة اسم العميل'],
  fld_phone:        ['تليفون العميل', 'اسم خانة رقم تليفون العميل'],
  fld_paid:         ['المبلغ المحصّل', 'اسم خانة الفلوس اللي اتحصلت من الطلب'],
  fld_shipped:      ['تم الشحن', 'اسم علامة تم الشحن'],
  fld_collected:    ['تم التحصيل بالكامل', 'اسم علامة التحصيل الكامل'],
  fld_retqty:       ['كمية المرتجع', 'اسم خانة عدد القطع اللي رجعت'],
  fld_retrecv:      ['المرتجع وصل و سليم', 'اسم علامة وصول المرتجع للمخزن'],
  fld_notes:        ['ملاحظات', 'اسم خانة الملاحظات'],

  calc_title:       ['حساب الطلب (زي ما هو)', 'عنوان صندوق حساب الطلب'],
  calc_gross:       ['قيمة الطلب قبل المرتجع', 'سطر قيمة الطلب الكاملة'],
  calc_ret:         ['خصم المرتجع', 'سطر خصم قيمة المرتجع'],
  calc_rev:         ['صافي المبيعات', 'سطر صافي المبيعات بعد المرتجع'],
  calc_cogs:        ['تكلفة البضاعة المباعة', 'سطر تكلفة القطع المباعة'],
  calc_comm:        ['عمولة المنصة', 'سطر العمولة'],
  calc_ship:        ['مصاريف الشحن', 'سطر الشحن'],
  calc_other:       ['مصاريف أخرى', 'سطر مصاريف أخرى'],
  calc_profit:      ['ربح الطلب', 'سطر ربح الطلب'],
  calc_paid:        ['المحصّل', 'سطر المحصل في حساب الطلب'],
  calc_due:         ['المتبقي', 'سطر المتبقي في حساب الطلب'],
  calc_formula:     ['الربح = صافي المبيعات − التكلفة − العمولة − الشحن − أخرى', 'شرح معادلة ربح الطلب'],
  calc_margin:      ['هامش الربح', 'سطر نسبة الربح من المبيعات'],

  warn_dup:         ['في طلب مسجل قبل كده بنفس المنتج والعميل. راجعه قبل الحفظ.', 'تحذير الطلب المكرر'],
  warn_stock:       ['الكمية المطلوبة أكبر من المتاح في المخزون.', 'تحذير الكمية أكبر من المخزون'],
  warn_ret:         ['كمية المرتجع أكبر من كمية الطلب.', 'تحذير مرتجع أكبر من الطلب'],
  warn_noprod:      ['اختار منتج الأول.', 'تحذير عدم اختيار منتج'],
  warn_qty:         ['الكمية لازم تكون أكبر من صفر.', 'تحذير كمية غير صحيحة'],

  btn_save:         ['حفظ', 'زرار الحفظ في النماذج'],
  btn_cancel:       ['إلغاء', 'زرار إلغاء في النماذج'],
  btn_close:        ['إغلاق', 'زرار إغلاق'],
  saved_ok:         ['تم الحفظ', 'رسالة بعد الحفظ بنجاح'],
  deleted_ok:       ['تم الحذف', 'رسالة بعد الحذف'],
  confirm_del:      ['متأكد إنك عايز تحذف؟ مفيش رجوع بعد كده.', 'رسالة تأكيد الحذف'],

  stock_title:      ['المخزون', 'عنوان شاشة المخزون'],
  stock_new:        ['+ منتج جديد', 'زرار إضافة منتج'],
  stock_add_qty:    ['+ توريد كمية', 'زرار إضافة كمية للمخزون'],
  th_stock:         ['المتاح', 'عنوان عمود الكمية المتاحة'],
  th_cost:          ['التكلفة', 'عنوان عمود التكلفة'],
  th_value:         ['قيمة المخزون', 'عنوان عمود قيمة المخزون'],
  th_threshold:     ['حد التنبيه', 'عنوان عمود حد التنبيه'],
  low_badge:        ['قرّب يخلص', 'علامة المخزون القليل'],
  ok_badge:         ['متاح', 'علامة المخزون المتاح'],
  out_badge:        ['خلص', 'علامة المخزون الصفر'],
  pf_new:           ['منتج جديد', 'عنوان نموذج إضافة منتج'],
  pf_edit:          ['تعديل المنتج', 'عنوان نموذج تعديل منتج'],
  fld_name:         ['اسم المنتج', 'اسم خانة اسم المنتج'],
  fld_pcode:        ['كود المنتج', 'اسم خانة كود المنتج'],
  fld_openqty:      ['الكمية الافتتاحية', 'اسم خانة الكمية الموجودة دلوقتي'],
  fld_threshold:    ['حد التنبيه للمخزون', 'اسم خانة الحد اللي تحته يظهر تنبيه'],
  fld_photo:        ['صورة المنتج', 'اسم خانة صورة المنتج'],
  fld_prod_notes:   ['ملاحظات', 'اسم خانة ملاحظات المنتج'],
  photo_pick:       ['اختار صورة', 'نص زرار اختيار الصورة'],
  photo_remove:     ['شيل الصورة', 'نص زرار حذف الصورة'],
  sd_title:         ['حركة المخزون', 'عنوان نافذة تفاصيل المخزون'],
  sd_open:          ['الكمية الافتتاحية', 'سطر الكمية الافتتاحية'],
  sd_adds:          ['توريدات مضافة', 'سطر الكميات المضافة'],
  sd_out:           ['اتشحن (نقص)', 'سطر الكميات الخارجة بالشحن'],
  sd_in:            ['مرتجعات وصلت (زيادة)', 'سطر المرتجعات الداخلة'],
  sd_now:           ['المتاح دلوقتي', 'سطر الكمية الحالية'],
  sd_formula:       ['المتاح = الافتتاحية + التوريدات − المشحون + المرتجعات الواصلة', 'شرح معادلة المخزون'],
  stock_empty:      ['مفيش منتجات لسه', 'رسالة لما مفيش منتجات'],
  stock_empty_body: ['ضيف أول منتج بصورة وكمية وتكلفة وسعر، وهيبقى هو أساس كل الحسابات.', 'شرح تحت رسالة مفيش منتجات'],
  add_qty_title:    ['توريد كمية للمخزون', 'عنوان نافذة توريد كمية'],
  fld_add_qty:      ['الكمية المضافة', 'اسم خانة الكمية المضافة'],
  fld_add_note:     ['ملاحظة (اختياري)', 'اسم خانة ملاحظة التوريد'],

  pay_title:        ['التحصيل', 'عنوان شاشة التحصيل'],
  pay_sum_paid:     ['إجمالي المحصّل', 'إجمالي الفلوس اللي اتحصلت'],
  pay_sum_due:      ['إجمالي المتبقي', 'إجمالي الفلوس اللي لسه عند العملاء'],
  pay_sum_orders:   ['طلبات فيها متبقي', 'عدد الطلبات اللي فيها فلوس لسه'],
  pay_amount_ph:    ['المبلغ اللي اتحصل دلوقتي', 'نص توضيحي جوه خانة مبلغ التحصيل'],
  th_remaining:     ['المتبقي', 'عنوان عمود المتبقي'],
  pay_empty:        ['مفيش فلوس متبقية', 'رسالة لما كل الطلبات اتحصلت'],
  pay_empty_body:   ['كل الطلبات المسجلة اتحصلت بالكامل.', 'شرح تحت رسالة مفيش متبقي'],
  pay_over:         ['محصّل زيادة', 'علامة إن المدفوع أكبر من قيمة الطلب'],
  collect_all:      ['تحصيل الكل', 'زرار تحصيل كل المتبقي'],
  added_ok:         ['تم تسجيل التحصيل', 'رسالة بعد تسجيل مبلغ'],

  exp_title:        ['المصاريف', 'عنوان شاشة المصاريف'],
  exp_new:          ['+ مصروف جديد', 'زرار إضافة مصروف'],
  th_exp_date:      ['التاريخ', 'عنوان عمود تاريخ المصروف'],
  th_exp_desc:      ['البيان', 'عنوان عمود وصف المصروف'],
  th_exp_cat:       ['النوع', 'عنوان عمود نوع المصروف'],
  th_exp_amt:       ['المبلغ', 'عنوان عمود مبلغ المصروف'],
  exp_total:        ['إجمالي المصاريف', 'إجمالي كل المصاريف'],
  exp_empty:        ['مفيش مصاريف مسجلة', 'رسالة لما مفيش مصاريف'],
  fld_amount:       ['المبلغ', 'اسم خانة المبلغ'],
  fld_desc:         ['البيان', 'اسم خانة وصف المصروف'],
  fld_cat:          ['النوع', 'اسم خانة نوع المصروف'],
  cat_pack:         ['تغليف', 'نوع مصروف التغليف'],
  cat_ads:          ['إعلانات', 'نوع مصروف الإعلانات'],
  cat_ship:         ['شحن عام', 'نوع مصروف الشحن العام'],
  cat_other:        ['أخرى', 'نوع مصروف تاني'],

  rep_title:        ['التقارير', 'عنوان شاشة التقارير'],
  rep_statement:    ['الحساب الكامل', 'عنوان كشف الحساب'],
  rep_rev:          ['صافي المبيعات', 'سطر المبيعات في كشف الحساب'],
  rep_cogs:         ['تكلفة البضاعة المباعة', 'سطر التكلفة في كشف الحساب'],
  rep_comm:         ['عمولات المنصات', 'سطر العمولات'],
  rep_ship:         ['مصاريف الشحن', 'سطر الشحن'],
  rep_other:        ['مصاريف أخرى على الطلبات', 'سطر مصاريف أخرى'],
  rep_exp:          ['المصاريف العامة', 'سطر المصاريف العامة'],
  rep_profit:       ['الربح قبل المصاريف العامة', 'سطر الربح قبل المصاريف'],
  rep_net:          ['صافي الربح', 'سطر صافي الربح'],
  rep_by_prod:      ['الربح لكل منتج', 'عنوان تقرير المنتجات'],
  rep_by_plat:      ['الربح لكل منصة', 'عنوان تقرير المنصات'],
  rep_qty_sold:     ['قطع اتباعت', 'عنوان عمود القطع المباعة'],
  rep_rev_col:      ['المبيعات', 'عنوان عمود المبيعات'],
  rep_profit_col:   ['الربح', 'عنوان عمود الربح'],
  rep_margin:       ['نسبة الربح', 'عنوان عمود نسبة الربح'],
  rep_note:         ['كل الأرقام محسوبة من الطلبات والمصاريف المسجلة، بعد خصم المرتجعات.', 'ملاحظة تحت التقارير'],
  rep_empty:        ['مفيش بيانات كفاية للتقارير', 'رسالة لما مفيش بيانات'],

  out_title:        ['توقعات الشغل', 'عنوان شاشة التوقعات'],
  out_note:         ['اكتب أرقامك المتوقعة والشاشة بتحسب النتيجة بالمعادلة نفسها اللي بنحسب بيها الطلبات الحقيقية.', 'شرح شاشة التوقعات'],
  out_orders:       ['عدد الطلبات المتوقعة في الشهر', 'خانة عدد الطلبات المتوقعة'],
  out_price:        ['متوسط سعر البيع للقطعة', 'خانة متوسط سعر البيع'],
  out_cost:         ['متوسط تكلفة القطعة', 'خانة متوسط التكلفة'],
  out_comm_pct:     ['نسبة عمولة المنصة %', 'خانة نسبة العمولة'],
  out_ship:         ['متوسط الشحن للطلب', 'خانة متوسط الشحن'],
  out_fixed:        ['مصاريف ثابتة في الشهر', 'خانة المصاريف الثابتة'],
  out_res:          ['النتيجة المتوقعة', 'عنوان نتيجة التوقعات'],
  out_rev:          ['الإيراد المتوقع', 'سطر الإيراد المتوقع'],
  out_totcost:      ['إجمالي التكلفة والعمولة والشحن', 'سطر التكاليف المتوقعة'],
  out_profit:       ['الربح المتوقع', 'سطر الربح المتوقع'],
  out_margin:       ['نسبة الربح', 'سطر نسبة الربح المتوقعة'],
  out_be:           ['نقطة التعادل', 'سطر نقطة التعادل'],
  out_be_note:      ['عدد القطع اللي لازم تبيعها في الشهر عشان تغطي المصاريف الثابتة', 'شرح نقطة التعادل'],
  out_sens:         ['لو السعر اتغير', 'عنوان جدول حساسية السعر'],
  out_scen:         ['السيناريو', 'عنوان عمود السيناريو'],
  out_sens_note:    ['نفس التكاليف، بسعر بيع مختلف', 'شرح جدول السيناريوهات'],
  out_formula:      ['الربح المتوقع = (عدد الطلبات × (السعر − التكلفة − الشحن)) − (العمولة × الإيراد) − المصاريف الثابتة', 'شرح معادلة التوقعات'],
  out_apply:        ['املا الأرقام من شغلي الحالي', 'زرار ملء التوقعات بأرقام الشغل الحالي'],

  set_title:        ['الإعدادات', 'عنوان شاشة الإعدادات'],
  set_shop:         ['اسم المتجر', 'خانة اسم المتجر'],
  set_currency:     ['العملة', 'خانة رمز العملة'],
  set_threshold:    ['حد التنبيه الافتراضي', 'الحد الافتراضي لتنبيه المخزون'],
  set_save:         ['حفظ الإعدادات', 'زرار حفظ الإعدادات'],
  set_backup:       ['النسخ الاحتياطي', 'عنوان قسم النسخ الاحتياطي'],
  set_export:       ['⬇ نزّل نسخة احتياطية', 'زرار تصدير نسخة'],
  set_import:       ['⬆ استرجاع من نسخة', 'زرار استيراد نسخة'],
  set_reset:        ['مسح كل البيانات', 'زرار مسح كل البيانات'],
  set_reset_note:   ['النسخة الاحتياطية بتحفظ كل حاجة في ملف على تليفونك. خد نسخة كل فترة، وبالذات قبل أي مسح.', 'شرح النسخ الاحتياطي'],
  set_texts:        ['تعديل نصوص الواجهة', 'عنوان قسم تعديل النصوص'],
  set_texts_note:   ['غيّر أي كلمة في البرنامج من هنا. التعديل بيتحفظ فورًا، وتحت كل خانة شرح وظيفتها.', 'شرح تعديل النصوص'],
  set_texts_search: ['دوّر على الكلمة اللي عايز تغيرها', 'خانة البحث في النصوص'],
  set_text_reset:   ['إرجاع النص الأصلي', 'زرار إرجاع نص واحد'],
  set_about:        ['عن البرنامج', 'عنوان قسم عن البرنامج'],
  set_about_body:   ['البرنامج ملف واحد شغال على المتصفح، مفيش إنترنت ولا تركيب. بياناتك متخزنة في المتصفح نفسه، وبتفضل موجودة لما تقفل وتفتح. لو مسحت بيانات المتصفح هتتمسح، عشان كده خد نسخة احتياطية.', 'شرح عن البرنامج والتخزين'],
  set_demo:         ['حمّل بيانات تجريبية', 'زرار تحميل بيانات تجريبية للتجربة'],
  set_demo_note:    ['بيانات وهمية عشان تجرب البرنامج وتشوف الأرقام شغالة. امسحها بعدين من مسح كل البيانات.', 'شرح البيانات التجريبية'],
  saved_settings:   ['تم حفظ الإعدادات', 'رسالة بعد حفظ الإعدادات'],
  imported_ok:      ['تم استرجاع النسخة', 'رسالة بعد استيراد ناسخة'],
  import_err:       ['الملف مش نسخة صحيحة', 'رسالة خطأ في الاستيراد'],
  reset_done:       ['تم مسح البيانات', 'رسالة بعد المسح'],
  reset_confirm:    ['ده هيمسح كل المنتجات والطلبات والمصاريف من المتصفح. متأكد؟', 'تأكيد مسح البيانات'],
  common_all:       ['الكل', 'كلمة الكل'],
  common_total:     ['الإجمالي', 'كلمة الإجمالي'],
  common_close:     ['إغلاق', 'كلمة إغلاق'],
  common_no:        ['لأ', 'كلمة لأ'],
  common_yes:       ['أيوه', 'كلمة أيوه'],
  not_in_v1:        ['مش في النسخة دي', 'عنوان قائمة الحاجات اللي لسه مش موجودة'],
  currency_default: ['ج.م', 'رمز العملة الافتراضي']
};

/* ============================================================
   2) الحالة والتخزين
   ============================================================ */
var DB_KEY = 'mido_inventory_v1';
var state = null;

function blankState(){
  return {
    version: 2,
    settings: { shop: 'متجري', currency: TXT.currency_default[0], lowStock: 3, text: {} },
    products: [],
    orders: [],
    stockAdds: [],
    expenses: [],
    filter: { preset: 'all', from: '', to: '' },
    ui: { tab: 'home', orderFilter: 'all', orderSearch: '', textSearch: '' },
    seq: { order: 1000 }
  };
}

/* ترحيل أي نسخة قديمة لنفس الشكل الحالي (النسخة 1 كان فيها منتج واحد في الطلب) */
function normalize(d){
  var b = blankState();
  if(!d || typeof d !== 'object') d = {};
  d.settings = Object.assign(b.settings, d.settings || {});
  if(!d.settings.text || typeof d.settings.text !== 'object') d.settings.text = {};
  d.products = Array.isArray(d.products) ? d.products : [];
  d.orders = Array.isArray(d.orders) ? d.orders : [];
  d.stockAdds = Array.isArray(d.stockAdds) ? d.stockAdds : [];
  d.expenses = Array.isArray(d.expenses) ? d.expenses : [];
  d.ui = Object.assign(b.ui, d.ui || {});
  d.seq = Object.assign(b.seq, d.seq || {});
  d.filter = Object.assign(b.filter, d.filter || {});
  d.orders.forEach(function(o){
    if(!Array.isArray(o.items)){
      o.items = [{
        id: 'it-' + Math.random().toString(36).slice(2, 9),
        productId: o.productId || '',
        qty: n2(o.qty),
        unitPrice: n2(o.unitPrice),
        unitCost: (o.unitCost === '' || o.unitCost === null || o.unitCost === undefined) ? null : n2(o.unitCost),
        returnQty: n2(o.returnQty),
        returnReceived: !!o.returnReceived
      }];
    }
    o.items.forEach(function(it){
      if(!it.id) it.id = 'it-' + Math.random().toString(36).slice(2, 9);
      it.qty = n2(it.qty);
      it.unitPrice = n2(it.unitPrice);
      it.returnQty = n2(it.returnQty);
      it.unitCost = (it.unitCost === '' || it.unitCost === null || it.unitCost === undefined) ? null : n2(it.unitCost);
      it.returnReceived = !!it.returnReceived;
    });
    o.commission = n2(o.commission);
    o.shipping = n2(o.shipping);
    o.otherCost = n2(o.otherCost);
    o.paid = n2(o.paid);
    o.shipped = !!o.shipped;
    o.collected = !!o.collected;
  });
  d.version = 2;
  return d;
}

function load(){
  try{
    var raw = localStorage.getItem(DB_KEY);
    if(!raw) return null;
    return normalize(JSON.parse(raw));
  }catch(e){ return null; }
}
function saveLocal(){
  try{ localStorage.setItem(DB_KEY, JSON.stringify(state)); }
  catch(e){
    toast('مساحة المتصفح امتلت. نزّل نسخة احتياطية من الإعدادات وشيل صور منتجات مش محتاجها.');
  }
}
function save(){
  saveLocal();
  cloudDirty();
}

/* ============================================================
   3) أدوات مساعدة
   ============================================================ */
function t(k){
  var o = state && state.settings && state.settings.text;
  if(o && o[k] !== undefined && o[k] !== '') return o[k];
  return (TXT[k] ? TXT[k][0] : k);
}
function safePhoto(s){
  return /^data:image\/(?:jpeg|png|webp|gif);base64,[a-z0-9+\/]+={0,2}$/i.test(s) ? s : '';
}
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function r2(n){ var v = Number(n); if(!isFinite(v)) v = 0; return Math.round((v + (v >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }
function n2(n){ var v = Number(n); return isFinite(v) ? v : 0; }
function fmt(n){
  var v = r2(n);
  var neg = v < 0; if(neg) v = -v;
  var s = v.toFixed(2);
  var p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + p[0] + '.' + p[1];
}
function money(n){ return fmt(n) + ' ' + state.settings.currency; }
function neg(v){ var x = r2(v); return x === 0 ? fmt(0) : '−' + fmt(Math.abs(x)); }
function fmtQty(n){
  var v = r2(n);
  return (v % 1 === 0) ? String(v) : fmt(v);
}
function pct(n){ return (r2(n)).toFixed(1) + '%'; }
function uid(p){ return p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7); }
function todayISO(){
  var d = new Date();
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var dd = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + dd;
}
function dateShort(iso){
  if(!iso) return '—';
  var p = String(iso).split('-');
  if(p.length !== 3) return iso;
  return p[2] + '/' + p[1] + '/' + p[0];
}
function toast(msg){
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(function(){ el.classList.remove('on'); }, 2400);
}
function productById(id){ for(var i=0;i<state.products.length;i++){ if(state.products[i].id === id) return state.products[i]; } return null; }
function orderById(id){ for(var i=0;i<state.orders.length;i++){ if(state.orders[i].id === id) return state.orders[i]; } return null; }

/* ============================================================
   4) الحسابات (قواعد ثابتة، مفيش أي تقدير)
   ============================================================ */
function allocateShares(weights, total){
  /* توزيع تكاليف الطلب (عمولة/شحن/أخرى) على السطور بنسبة مبيعات كل سطر،
     والباقي بيتحط على أكبر كسر عشان مجموع السطور يساوي مبلغ الطلب بالظبط */
  var n = weights.length;
  if(!n) return [];
  var cents = Math.round(r2(total) * 100);
  var wsum = 0;
  weights.forEach(function(w){ wsum += Math.max(0, n2(w)); });
  var shares = [];
  for(var i = 0; i < n; i++) shares[i] = 0;
  if(cents === 0) return shares;
  if(wsum <= 0){
    var base = Math.floor(cents / n), rem0 = cents - base * n;
    for(var j = 0; j < n; j++) shares[j] = base + (j < rem0 ? 1 : 0);
  } else {
    var exact = [], used = 0;
    for(var k = 0; k < n; k++){
      var v = Math.max(0, n2(weights[k])) / wsum * cents;
      exact.push(v);
      shares[k] = Math.floor(v);
      used += shares[k];
    }
    var left = cents - used;
    var idx = exact.map(function(v, i2){ return {i: i2, f: v - Math.floor(v)}; })
      .sort(function(a, b){ return b.f - a.f || a.i - b.i; });
    for(var m = 0; m < left; m++) shares[idx[m % n].i] += 1;
  }
  return shares.map(function(c){ return c / 100; });
}

function orderCalc(o){
  var lines = [];
  (o.items || []).forEach(function(it){
    var p = productById(it.productId) || {};
    var qty = n2(it.qty);
    var retQty = Math.min(n2(it.returnQty), qty);
    var netQty = Math.max(0, qty - retQty);
    var price = n2(it.unitPrice);
    var cost = (it.unitCost === null || it.unitCost === undefined || it.unitCost === '') ? n2(p.cost) : n2(it.unitCost);
    lines.push({
      it: it, product: p, name: p.name || '(منتج محذوف)',
      qty: qty, retQty: retQty, netQty: netQty, price: price, cost: cost,
      gross: r2(qty * price), retValue: r2(retQty * price),
      revenue: r2(netQty * price), cogs: r2(netQty * cost),
      share: 0, profit: 0
    });
  });
  var gross = 0, retValue = 0, revenue = 0, cogs = 0, qty = 0, netQty = 0;
  lines.forEach(function(l){
    gross += l.gross; retValue += l.retValue; revenue += l.revenue;
    cogs += l.cogs; qty += l.qty; netQty += l.netQty;
  });
  gross = r2(gross); retValue = r2(retValue); revenue = r2(revenue);
  cogs = r2(cogs); qty = r2(qty); netQty = r2(netQty);
  var commission = r2(n2(o.commission));
  var shipping = r2(n2(o.shipping));
  var other = r2(n2(o.otherCost));
  var orderCosts = r2(commission + shipping + other);
  var shares = allocateShares(lines.map(function(l){ return l.revenue; }), orderCosts);
  lines.forEach(function(l, i){
    l.share = shares[i] || 0;
    l.profit = r2(l.revenue - l.cogs - l.share);
  });
  var profit = r2(revenue - cogs - orderCosts);
  var paid = r2(n2(o.paid));
  var remaining = r2(Math.max(0, revenue - paid));
  var over = r2(Math.max(0, paid - revenue));
  var margin = revenue > 0 ? r2(profit / revenue * 100) : 0;
  return {
    lines: lines, qty: qty, netQty: netQty, retQty: r2(qty - netQty),
    gross: gross, retValue: retValue, revenue: revenue, cogs: cogs,
    commission: commission, shipping: shipping, other: other, orderCosts: orderCosts,
    profit: profit, paid: paid, remaining: remaining, over: over, margin: margin,
    itemsLabel: lines.map(function(l){ return l.name; }).join(' + ')
  };
}

function productStock(p){
  var open = n2(p.openQty);
  var adds = 0, out = 0, back = 0;
  state.stockAdds.forEach(function(a){ if(a.productId === p.id) adds += n2(a.qty); });
  state.orders.forEach(function(o){
    (o.items || []).forEach(function(it){
      if(it.productId !== p.id) return;
      if(o.shipped) out += n2(it.qty);
      if(n2(it.returnQty) > 0 && it.returnReceived) back += Math.min(n2(it.returnQty), n2(it.qty));
    });
  });
  return {open:open, adds:r2(adds), out:r2(out), back:r2(back), stock:r2(open + adds - out + back)};
}

function totals(orders, expenses){
  orders = orders || state.orders;
  expenses = expenses || state.expenses;
  var s = {count:0, revenue:0, cogs:0, commission:0, shipping:0, other:0, profit:0, paid:0,
           remaining:0, over:0, netQty:0, expenses:0, net:0, stockValue:0, stockUnits:0};
  orders.forEach(function(o){
    var c = orderCalc(o);
    s.count++;
    s.revenue += c.revenue; s.cogs += c.cogs; s.commission += c.commission;
    s.shipping += c.shipping; s.other += c.other; s.profit += c.profit;
    s.paid += c.paid; s.remaining += c.remaining; s.over += c.over; s.netQty += c.netQty;
  });
  expenses.forEach(function(e){ s.expenses += n2(e.amount); });
  state.products.forEach(function(p){
    var st = productStock(p);
    s.stockValue += st.stock * n2(p.cost);
    s.stockUnits += st.stock;
  });
  ['revenue','cogs','commission','shipping','other','profit','paid','remaining','over','netQty','expenses','stockValue','stockUnits']
    .forEach(function(k){ s[k] = r2(s[k]); });
  s.net = r2(s.profit - s.expenses);
  return s;
}

function byProduct(orders){
  orders = orders || state.orders;
  var map = {};
  state.products.forEach(function(p){
    map[p.id] = {id:p.id, name:p.name, photo:p.photo || '', qty:0, revenue:0, cogs:0, costs:0,
                 profit:0, stock:productStock(p).stock};
  });
  orders.forEach(function(o){
    orderCalc(o).lines.forEach(function(l){
      var m = map[l.it.productId];
      if(!m){
        m = map[l.it.productId] = {id:l.it.productId, name:l.name, photo:'', qty:0, revenue:0, cogs:0, costs:0, profit:0, stock:0};
      }
      m.qty += l.netQty; m.revenue += l.revenue; m.cogs += l.cogs;
      m.costs += l.share; m.profit += l.profit;
    });
  });
  return Object.keys(map).map(function(k){
    var m = map[k];
    ['qty','revenue','cogs','costs','profit'].forEach(function(f){ m[f] = r2(m[f]); });
    m.margin = m.revenue > 0 ? r2(m.profit / m.revenue * 100) : 0;
    return m;
  }).sort(function(a,b){ return b.profit - a.profit; });
}

function byPlatform(orders){
  orders = orders || state.orders;
  var map = {};
  orders.forEach(function(o){
    var c = orderCalc(o);
    var k = o.platform || t('plat_other');
    if(!map[k]) map[k] = {name:k, count:0, qty:0, revenue:0, profit:0};
    map[k].count++; map[k].qty += c.netQty; map[k].revenue += c.revenue; map[k].profit += c.profit;
  });
  return Object.keys(map).map(function(k){
    var m = map[k];
    m.qty = r2(m.qty); m.revenue = r2(m.revenue); m.profit = r2(m.profit);
    m.margin = m.revenue > 0 ? r2(m.profit / m.revenue * 100) : 0;
    return m;
  }).sort(function(a,b){ return b.revenue - a.revenue; });
}

/* ============================================================
   4-ب) فلتر التاريخ
   ============================================================ */
function pad2(n){ return (n < 10 ? '0' : '') + n; }
function isoOf(d){ return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function monthRange(offset){
  var now = new Date();
  var a = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  var b = new Date(now.getFullYear(), now.getMonth() + offset + 1, 0);
  return {from: isoOf(a), to: isoOf(b)};
}
function currentRange(){
  var f = state.filter || {preset:'all'};
  if(f.preset === 'month') return monthRange(0);
  if(f.preset === 'last') return monthRange(-1);
  if(f.preset === 'custom') return {from: f.from || '', to: f.to || ''};
  return {from:'', to:''};
}
function inRange(dateStr){
  var r = currentRange();
  var d = String(dateStr || '');
  if(!d) return !(r.from || r.to);
  if(r.from && d < r.from) return false;
  if(r.to && d > r.to) return false;
  return true;
}
function scopedOrders(){ return state.orders.filter(function(o){ return inRange(o.date); }); }
function scopedExpenses(){ return state.expenses.filter(function(e){ return inRange(e.date); }); }
function rangeLabel(){
  var f = state.filter || {};
  if(!f.preset || f.preset === 'all') return t('d_all_label');
  var r = currentRange();
  if(!r.from && !r.to) return t('d_all_label');
  return t('d_from') + ' ' + (r.from ? dateShort(r.from) : '…') + ' ' + t('d_to') + ' ' + (r.to ? dateShort(r.to) : '…');
}
function filterBar(){
  var f = state.filter || {};
  var h = '<div class="searchbar" style="margin-bottom:10px">' +
    '<div class="tabs2" style="margin:0">' +
    [['all', t('d_all')], ['month', t('d_month')], ['last', t('d_last')], ['custom', t('d_custom')]].map(function(x){
      return '<button data-act="date-preset" data-p="' + x[0] + '" class="' + (f.preset === x[0] ? 'on' : '') + '">' + esc(x[1]) + '</button>';
    }).join('') +
    '</div>';
  if(f.preset === 'custom'){
    h += '<input type="date" id="dFrom" value="' + esc(f.from || '') + '" style="max-width:165px">' +
         '<input type="date" id="dTo" value="' + esc(f.to || '') + '" style="max-width:165px">';
  }
  h += '<span class="hint">' + esc(rangeLabel()) + '</span></div>';
  return h;
}

/* نصوص إضافية */
Object.assign(TXT, {
  st_ship_yes:   ['اتشحن', 'علامة الطلب المشحون'],
  st_ship_no:    ['لسه', 'علامة الطلب اللي ما اتشحنش'],
  st_coll_yes:   ['اتحصّل', 'علامة الطلب المحصل بالكامل'],
  st_coll_no:    ['لسه', 'علامة الطلب اللي ما اتحصلش'],
  st_partial:    ['جزئي', 'علامة التحصيل الجزئي'],
  st_none:       ['مفيش مبلغ', 'علامة الطلب اللي مفيش عليه فلوس'],
  st_ret_yes:    ['وصل', 'علامة المرتجع اللي وصل'],
  st_ret_wait:   ['لسه ما وصلش', 'علامة المرتجع اللي لسه ما وصلش'],
  btn_start_product: ['ضيف أول منتج', 'زرار إضافة أول منتج'],
  btn_start_order:   ['سجّل أول طلب', 'زرار تسجيل أول طلب'],
  th_margin:     ['نسبة الربح', 'عنوان عمود نسبة الربح'],
  th_units:      ['القطع', 'عنوان عمود عدد القطع'],
  quick_actions: ['إجراءات سريعة', 'عنوان كارت الإجراءات السريعة'],
  qa_order:      ['تسجيل طلب', 'زرار سريع لتسجيل طلب'],
  qa_product:    ['إضافة منتج', 'زرار سريع لإضافة منتج'],
  qa_expense:    ['إضافة مصروف', 'زرار سريع لإضافة مصروف'],
  qa_backup:     ['نسخة احتياطية', 'زرار سريع لأخذ نسخة'],
  nav_more_note: ['', ''],
  unit_piece:    ['قطعة', 'كلمة قطعة'],
  unit_order:    ['طلب', 'كلمة طلب'],
  of_hint_stock: ['المخزون بينقص تلقائي لما تعلّم الطلب إنه اتشحن، وبيرجع تاني لما تسجل مرتجع واصل وسليم.', 'شرح تأثير الشحن والمرتجع على المخزون'],
  of_hint_auto:  ['الكود بيتولد لوحده، وتقدر تغيره.', 'شرح كود الطلب'],
  pay_partial_hint: ['لو العميل دفع جزء، اكتب المبلغ اللي دفعه، والباقي هيفضل ظاهر كمتبقي.', 'شرح التحصيل الجزئي']
});

/* ============================================================
   5) الرسم
   ============================================================ */
var IC = {
  home:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/></svg>',
  orders:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></svg>',
  stock:'<svg viewBox="0 0 24 24"><path d="M3 8 12 3l9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  pay:'<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.4"/><path d="M6 12h.01M18 12h.01"/></svg>',
  exp:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.5 8h5M9.5 12h5"/></svg>',
  rep:'<svg viewBox="0 0 24 24"><path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/></svg>',
  out:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M21 7v5h-5"/></svg>',
  set:'<svg viewBox="0 0 24 24"><path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h9M19 18h1"/><circle cx="16" cy="6" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="16" cy="18" r="2.2"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><path d="M3 7h10v9H3zM13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  undo:'<svg viewBox="0 0 24 24"><path d="M9 7H5V3"/><path d="M5 7c2.5-2.6 6.4-3.4 9.6-1.6A8 8 0 0 1 12 20"/></svg>',
  down:'<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>',
  print:'<svg viewBox="0 0 24 24"><path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v5H7z"/></svg>'
};
var TABS = [{k:'home'},{k:'orders'},{k:'stock'},{k:'pay'},{k:'exp'},{k:'rep'},{k:'out'},{k:'set'}];

function renderNav(){
  document.getElementById('nav').innerHTML = TABS.map(function(x){
    return '<button data-act="tab" data-tab="' + x.k + '" class="' + (state.ui.tab === x.k ? 'on' : '') + '">' +
      '<span class="ic">' + (IC[x.k] || '') + '</span>' + esc(t('nav_' + x.k)) + '</button>';
  }).join('');
}

function render(){
  document.getElementById('shopName').textContent = state.settings.shop || 'متجري';
  document.getElementById('appSub').textContent = t('app_sub');
  document.title = t('app_title');
  var bp = document.getElementById('backupPill');
  if(bp) bp.innerHTML = IC.down + ' <span>' + esc(t('qa_backup')) + '</span>';
  if(session) setSync(cloud.status === 'idle' ? 'off' : cloud.status);
  renderNav();
  var fn = {home:screenHome, orders:screenOrders, stock:screenStock, pay:screenPay,
            exp:screenExp, rep:screenRep, out:screenOut, set:screenSet}[state.ui.tab] || screenHome;
  document.getElementById('view').innerHTML = fn();
  if(state.ui.tab === 'out') outlookRecalc();
}

function shipBadge(o){
  return o.shipped ? '<span class="badge b-ok">✓ ' + esc(t('st_ship_yes')) + '</span>'
                   : '<span class="badge b-mut">' + esc(t('st_ship_no')) + '</span>';
}
function collBadge(o){
  var c = orderCalc(o);
  if(c.revenue <= 0) return '<span class="badge b-mut">' + esc(t('st_none')) + '</span>';
  if(c.remaining <= 0) return '<span class="badge b-ok">✓ ' + esc(t('st_coll_yes')) + '</span>';
  if(c.paid > 0) return '<span class="badge b-warn">' + esc(t('st_partial')) + '</span>';
  return '<span class="badge b-bad">' + esc(t('st_coll_no')) + '</span>';
}
function retBadge(o, c){
  c = c || orderCalc(o);
  var q = n2(c.retQty);
  if(q <= 0) return '<span class="mut tiny">—</span>';
  var anyWait = c.lines.some(function(l){ return l.retQty > 0 && !l.it.returnReceived; });
  return '<span class="badge ' + (anyWait ? 'b-warn' : 'b-info') + '">' + fmtQty(q) + ' · ' +
    esc(anyWait ? t('st_ret_wait') : t('st_ret_yes')) + '</span>';
}

function stockBadge(p){
  var st = productStock(p), th = n2(p.threshold != null ? p.threshold : state.settings.lowStock);
  if(st.stock <= 0) return '<span class="badge b-bad">' + esc(t('out_badge')) + '</span>';
  if(st.stock <= th) return '<span class="badge b-warn">' + esc(t('low_badge')) + '</span>';
  return '<span class="badge b-ok">' + esc(t('ok_badge')) + '</span>';
}

/* ---------------- الرئيسية ---------------- */
function screenHome(){
  var s = totals();
  var low = [], due = [], rets = [];
  state.products.forEach(function(p){
    var st = productStock(p);
    var th = n2(p.threshold != null ? p.threshold : state.settings.lowStock);
    if(st.stock <= th) low.push({p:p, stock:st.stock, th:th});
  });
  state.orders.forEach(function(o){
    var c = orderCalc(o);
    if(c.remaining > 0) due.push({o:o, c:c});
    var pend = c.lines.filter(function(l){ return l.retQty > 0 && !l.it.returnReceived; });
    if(pend.length) rets.push({o:o, qty: pend.reduce(function(a,l){ return a + l.retQty; }, 0)});
  });
  var h = '';
  h += '<section class="kpis">' +
    kpi(t('kpi_sales'), money(s.revenue), 'b', t('kpi_sales_note')) +
    kpi(t('kpi_profit'), money(s.net), s.net >= 0 ? 'g' : 'r', t('kpi_profit_note')) +
    kpi(t('kpi_paid'), money(s.paid), 'g', t('kpi_paid_note')) +
    kpi(t('kpi_due'), money(s.remaining), s.remaining > 0 ? 'r' : '', t('kpi_due_note')) +
    kpi(t('kpi_stock'), money(s.stockValue), '', t('kpi_stock_note')) +
    kpi(t('kpi_orders'), String(s.count), '', t('kpi_orders_note')) +
  '</section>';

  /* تنبيهات */
  var alertItems = '';
  low.forEach(function(x){
    alertItems += '<div class="li warn" data-act="stock-detail" data-id="' + x.p.id + '" style="cursor:pointer">' +
      '<div class="l"><b>' + esc(x.p.name) + '</b><span class="tiny mut">' + esc(t('alert_low_t')) + ' · ' + esc(t('th_threshold')) + ': ' + fmtQty(x.th) + '</span></div>' +
      '<span class="badge b-warn">' + fmtQty(x.stock) + ' ' + esc(t('unit_piece')) + '</span></div>';
  });
  due.slice(0, 6).forEach(function(x){
    alertItems += '<div class="li" data-act="edit-order" data-id="' + x.o.id + '" style="cursor:pointer">' +
      '<div class="l"><b>' + esc(x.o.code) + ' · ' + esc(x.o.customer || '—') + '</b><span class="tiny mut">' + esc(t('alert_due_t')) + '</span></div>' +
      '<span class="badge b-bad">' + money(x.c.remaining) + '</span></div>';
  });
  rets.forEach(function(x){
    alertItems += '<div class="li warn" data-act="edit-order" data-id="' + x.o.id + '" style="cursor:pointer">' +
      '<div class="l"><b>' + esc(x.o.code) + '</b><span class="tiny mut">' + esc(t('alert_ret_t')) + '</span></div>' +
      '<span class="badge b-warn">' + fmtQty(x.qty) + ' ' + esc(t('unit_piece')) + '</span></div>';
  });
  if(!alertItems) alertItems = '<div class="empty">' + esc(t('no_alerts')) + '</div>';

  h += '<div class="row2">';
  h += '<section class="card"><h2>' + esc(t('alerts')) + '</h2><div class="list">' + alertItems + '</div></section>';

  /* آخر الطلبات */
  var last = state.orders.slice().sort(function(a,b){
    return String(b.date||'').localeCompare(String(a.date||'')) || String(b.code||'').localeCompare(String(a.code||''));
  }).slice(0, 6);
  var rows = last.map(function(o){
    var c = orderCalc(o);
    return '<tr data-act="edit-order" data-id="' + o.id + '" style="cursor:pointer">' +
      '<td class="num" data-l="' + esc(t('th_code')) + '"><span class="ltr">' + esc(o.code) + '</span></td>' +
      '<td class="tiny" data-l="' + esc(t('th_date')) + '">' + dateShort(o.date) + '</td>' +
      '<td data-l="' + esc(t('th_items')) + '">' + itemsCell(c) + '</td>' +
      '<td class="num" data-l="' + esc(t('th_qty')) + '">' + fmtQty(c.qty) + '</td>' +
      '<td class="num" data-l="' + esc(t('th_total')) + '">' + fmt(c.revenue) + '</td>' +
      '<td data-l="' + esc(t('th_ship')) + '">' + shipBadge(o) + '</td>' +
      '<td data-l="' + esc(t('th_coll')) + '">' + collBadge(o) + '</td></tr>';
  }).join('');
  h += '<section class="card"><h2>' + esc(t('last_orders')) +
    ' <button class="btn ghost sm" data-act="tab" data-tab="orders">' + esc(t('view_all')) + '</button></h2>' +
    (rows ? '<div class="tblwrap"><table class="resp"><thead><tr><th>' + esc(t('th_code')) + '</th><th>' + esc(t('th_date')) + '</th><th>' + esc(t('th_prod')) +
      '</th><th>' + esc(t('th_qty')) + '</th><th>' + esc(t('th_total')) + '</th><th>' + esc(t('th_ship')) + '</th><th>' + esc(t('th_coll')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
      : '<div class="empty"><span class="big">' + IC.orders + '</span>' + esc(t('empty_orders')) + '<div class="hint">' + esc(t('empty_orders_body')) + '</div></div>') +
    '</section>';
  h += '</div>';

  /* إجراءات سريعة + معادلة */
  h += '<div class="row2">';
  h += '<section class="card"><h2>' + esc(t('quick_actions')) + '</h2><div class="btnbar">' +
    '<button class="btn pri" data-act="new-order">' + esc(t('qa_order')) + '</button>' +
    '<button class="btn ghost" data-act="new-product">' + esc(t('qa_product')) + '</button>' +
    '<button class="btn ghost" data-act="new-expense">' + esc(t('qa_expense')) + '</button>' +
    '<button class="btn ghost" data-act="backup-now">' + esc(t('qa_backup')) + '</button>' +
    '</div></section>';
  h += '<section class="card"><h2>' + esc(t('eq_title')) + '</h2><p class="hint" style="margin:0">' + esc(t('eq_body')) + '</p></section>';
  h += '</div>';

  /* البداية */
  if(state.products.length === 0 && state.orders.length === 0){
    h = '<section class="card" style="border-color:#99f6e4;background:#f0fdfa"><h2>' + esc(t('first_steps')) + '</h2>' +
      '<p class="hint" style="margin-top:0">' + esc(t('first_steps_body')) + '</p><div class="btnbar">' +
      '<button class="btn pri" data-act="new-product">' + esc(t('btn_start_product')) + '</button>' +
      '<button class="btn ghost" data-act="new-order">' + esc(t('btn_start_order')) + '</button>' +
      '<button class="btn ghost" data-act="load-demo">' + esc(t('set_demo')) + '</button></div></section>' + h;
  }
  return h;
}
function kpi(lab, val, cls, note){
  return '<div class="kpi"><div class="lab">' + esc(lab) + '</div><div class="val ' + (cls||'') + '">' + esc(val) +
    '</div><div class="note">' + esc(note||'') + '</div></div>';
}

/* ---------------- الطلبات ---------------- */
function filteredOrders(){
  var q = String(state.ui.orderSearch || '').trim().toLowerCase();
  var f = state.ui.orderFilter || 'all';
  return scopedOrders().sort(function(a,b){
    return String(b.date||'').localeCompare(String(a.date||'')) || String(b.code||'').localeCompare(String(a.code||''));
  }).filter(function(o){
    var c = orderCalc(o);
    if(f === 'ship' && !o.shipped) return false;
    if(f === 'noship' && o.shipped) return false;
    if(f === 'coll' && !(c.revenue > 0 && c.remaining <= 0)) return false;
    if(f === 'nocoll' && !(c.remaining > 0)) return false;
    if(f === 'ret' && !(n2(c.retQty) > 0)) return false;
    if(q){
      var hay = [o.code, o.customer, o.phone, o.notes, o.platform, c.itemsLabel].join(' ').toLowerCase();
      if(hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}
function itemsCell(c){
  var n = c.lines.length;
  if(!n) return '<span class="mut">—</span>';
  var first = esc(c.lines[0].name);
  if(n === 1) return first;
  return first + ' <span class="badge b-mut">+' + (n - 1) + '</span>';
}
function screenOrders(){
  var list = filteredOrders();
  var all = scopedOrders();
  var sum = totals(all, []);
  var h = '<section class="card">';
  h += '<h2>' + esc(t('orders_title')) + ' <span class="sub">' + list.length + ' ' + esc(t('unit_order')) + ' · ' + esc(t('rep_rev')) + ': ' + money(sum.revenue) + '</span>' +
       '<button class="btn pri" data-act="new-order">' + esc(t('orders_new')) + '</button></h2>';
  h += filterBar();
  h += '<div class="searchbar"><input id="orderSearch" placeholder="' + esc(t('search_ph')) + '" value="' + esc(state.ui.orderSearch) + '">' +
    '<div class="tabs2" style="margin:0">' +
      ['all','noship','ship','nocoll','coll','ret'].map(function(f){
        return '<button data-act="order-filter" data-f="' + f + '" class="' + (state.ui.orderFilter === f ? 'on' : '') + '">' + esc(t('f_' + f)) + '</button>';
      }).join('') +
    '</div></div>';
  if(!list.length){
    h += '<div class="empty"><span class="big">' + IC.orders + '</span>' + esc(t('empty_orders')) + '<div class="hint">' + esc(t('empty_orders_body')) + '</div>' +
      '<div class="btnbar" style="justify-content:center;margin-top:12px"><button class="btn pri" data-act="new-order">' + esc(t('orders_new')) + '</button></div></div>';
  } else {
    var body = list.map(function(o){
      var c = orderCalc(o);
      return '<tr>' +
        '<td class="num" data-l="' + esc(t('th_code')) + '"><span class="ltr"><b>' + esc(o.code) + '</b></span><div class="tiny mut">' + esc(o.platform || '') + '</div></td>' +
        '<td class="tiny num" data-l="' + esc(t('th_date')) + '">' + dateShort(o.date) + '</td>' +
        '<td data-l="' + esc(t('th_items')) + '">' + itemsCell(c) + '<div class="tiny mut">' + esc(o.customer || '') + '</div></td>' +
        '<td class="num" data-l="' + esc(t('th_qty')) + '">' + fmtQty(c.qty) + '</td>' +
        '<td class="num" data-l="' + esc(t('th_total')) + '"><span class="ltr"><b>' + fmt(c.revenue) + '</b></span>' + (c.retQty > 0 ? '<div class="tiny mut"><span class="ltr">−' + fmt(c.retValue) + '</span></div>' : '') + '</td>' +
        '<td class="num" data-l="' + esc(t('th_paid')) + '">' + fmt(c.paid) + '</td>' +
        '<td class="num" data-l="' + esc(t('th_due')) + '">' + (c.remaining > 0 ? '<b style="color:#b91c1c">' + fmt(c.remaining) + '</b>' : '<span class="mut">0.00</span>') + '</td>' +
        '<td data-l="' + esc(t('th_ship')) + '">' + shipBadge(o) + '</td>' +
        '<td data-l="' + esc(t('th_coll')) + '">' + collBadge(o) + '</td>' +
        '<td data-l="' + esc(t('th_ret')) + '">' + retBadge(o, c) + '</td>' +
        '<td class="acts" data-l=""><div class="btnbar" style="gap:4px">' +
          '<button class="btn ghost sm" data-act="edit-order" data-id="' + o.id + '">' + esc(t('act_edit')) + '</button>' +
          '<button class="btn ghost sm" data-act="print-order" data-id="' + o.id + '" title="' + esc(t('print_order')) + '">' + IC.print + '</button>' +
          '<button class="btn ghost sm" data-act="toggle-ship" data-id="' + o.id + '" title="' + esc(o.shipped ? t('act_ship') : t('fld_shipped')) + '">' + (o.shipped ? IC.undo : IC.truck) + '</button>' +
          '<button class="btn danger sm" data-act="del-order" data-id="' + o.id + '">✕</button>' +
        '</div></td></tr>';
    }).join('');
    h += '<div class="tblwrap"><table class="resp"><thead><tr>' +
      ['th_code','th_date','th_items','th_qty','th_total','th_paid','th_due','th_ship','th_coll','th_ret','th_act']
        .map(function(k){ return '<th>' + esc(t(k)) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + body + '</tbody></table></div>';
  }
  h += '</section>';
  return h;
}

/* ============================================================
   6) نافذة الطلب (إضافة/تعديل)
   ============================================================ */
Object.assign(TXT, {
  plat_amazon: ['أمازون', 'اسم منصة أمازون في قائمة المنصات'],
  plat_jumia:  ['جوميا', 'اسم منصة جوميا'],
  plat_other:  ['أخرى', 'اسم أي منصة تانية'],
  no_products: ['لازم تضيف منتج الأول', 'رسالة لما تحاول تسجل طلب ومفيش منتجات'],
  stock_now:   ['المتاح في المخزون', 'سطر الكمية المتاحة في نموذج الطلب'],
  plat_amazon_short: ['أمازون', '']
});
function platforms(){
  return [t('plat_amazon'), t('plat_jumia'), t('plat_other')];
}

function openModal(html){
  document.getElementById('modalHost').innerHTML =
    '<div class="overlay" data-act="overlay"><div class="sheet" data-stop="1">' + html + '</div></div>';
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  document.getElementById('modalHost').innerHTML = '';
  document.body.style.overflow = '';
}

function fld(label, inner){
  return '<div class="fld"><label>' + esc(label) + '</label>' + inner + '</div>';
}
function inp(id, val, type, extra){
  return '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val == null ? '' : val) + '" ' + (extra || '') + '>';
}

Object.assign(TXT, {
  add_line:     ['+ سطر جديد', 'زرار إضافة منتج تاني في نفس الطلب'],
  del_line:     ['شيل السطر', 'زرار حذف سطر من الطلب'],
  no_items:     ['ضيف سطر واحد على الأقل فيه منتج وكمية', 'رسالة لما الطلب مفيهوش سطور'],
  items_title:  ['منتجات الطلب', 'عنوان قسم بنود الطلب'],
  line_total:   ['إجمالي السطر', 'عنوان خانة إجمالي السطر'],
  th_line:      ['السطر', 'عنوان عمود رقم السطر'],
  th_share:     ['حصة السطر من العمولة والشحن', 'عنوان عمود توزيع تكاليف الطلب'],
  th_items:     ['المنتجات', 'عنوان عمود المنتجات في جدول الطلبات'],
  print:        ['طباعة', 'زرار الطباعة'],
  print_order:  ['طباعة الطلب', 'عنوان ورقة طباعة الطلب'],
  print_report: ['طباعة / PDF', 'زرار طباعة التقرير'],
  print_foot:   ['ورقة داخلية من سيستم البضاعة', 'السطر الصغير أسفل ورقة الطباعة'],
  d_all:        ['كل الفترة', 'فلتر كل التواريخ'],
  d_month:      ['الشهر ده', 'فلتر الشهر الحالي'],
  d_last:       ['الشهر اللي فات', 'فلتر الشهر اللي فات'],
  d_custom:     ['مخصص', 'فلتر تاريخ مخصص'],
  d_from:       ['من', 'كلمة من في فلتر التاريخ'],
  d_to:         ['إلى', 'كلمة إلى في فلتر التاريخ'],
  d_all_label:  ['كل الفترة', 'نص بيوضح إن الفلتر على كل الفترة'],
  filter_note:  ['الأرقام اللي تحت محسوبة على الفترة المختارة', 'ملاحظة تحت فلتر التاريخ'],
  rep_period:   ['الفترة', 'عنوان الفترة في ورقة الطباعة'],
  order_of:     ['طلب رقم', 'كلمة طلب رقم'],
  print_items_hint: ['الكمية والأسعار زي ما اتسجلت في الطلب', 'ملاحظة في ورقة طباعة الطلب']
});

var _lines = [];
var _editOrderId = '';

function blankLine(){
  var p = state.products[0] || {};
  return {id:'', productId:p.id || '', qty:1, unitPrice:n2(p.price), unitCost:n2(p.cost), returnQty:0, returnReceived:false};
}

function lineRowHtml(l, i){
  var prods = state.products.map(function(p){
    return '<option value="' + p.id + '"' + (p.id === l.productId ? ' selected' : '') + '>' + esc(p.name) + '</option>';
  }).join('');
  var uv = (l.unitCost === null || l.unitCost === undefined) ? '' : l.unitCost;
  return '<div class="lrow" data-i="' + i + '">' +
    '<div class="lf"><label>' + esc(t('fld_product')) + '</label><select data-line="' + i + '" data-f="productId">' + prods + '</select></div>' +
    '<div class="lf"><label>' + esc(t('fld_qty')) + '</label><input type="number" min="1" step="1" inputmode="numeric" data-line="' + i + '" data-f="qty" value="' + esc(l.qty) + '"></div>' +
    '<div class="lf"><label>' + esc(t('fld_price')) + '</label><input type="number" min="0" step="0.01" inputmode="decimal" data-line="' + i + '" data-f="unitPrice" value="' + esc(l.unitPrice) + '"></div>' +
    '<div class="lf"><label>' + esc(t('fld_cost')) + '</label><input type="number" min="0" step="0.01" inputmode="decimal" data-line="' + i + '" data-f="unitCost" value="' + esc(uv) + '"></div>' +
    '<div class="lf"><label>' + esc(t('fld_retqty')) + '</label><input type="number" min="0" step="1" inputmode="numeric" data-line="' + i + '" data-f="returnQty" value="' + esc(l.returnQty) + '">' +
      '<label class="chk mini"><input type="checkbox" data-line="' + i + '" data-f="returnReceived"' + (l.returnReceived ? ' checked' : '') + '><span>' + esc(t('st_ret_yes')) + '</span></label></div>' +
    '<div class="lf"><label>' + esc(t('line_total')) + '</label><div class="ltot" id="ltot_' + i + '">—</div></div>' +
    '<div class="lf" style="justify-content:flex-end"><button class="btn danger sm" data-act="del-line" data-i="' + i + '" title="' + esc(t('del_line')) + '">✕</button></div>' +
  '</div>';
}

function renderLineRows(){
  var host = document.getElementById('lineRows');
  if(!host) return;
  host.innerHTML = _lines.map(function(l, i){ return lineRowHtml(l, i); }).join('') ||
    '<div class="hint">' + esc(t('no_items')) + '</div>';
}

function syncLines(){
  _lines = _lines.map(function(l, i){
    var out = Object.assign({}, l);
    var sel = document.querySelector('[data-line="' + i + '"][data-f="productId"]');
    if(sel) out.productId = sel.value;
    ['qty','unitPrice','unitCost','returnQty'].forEach(function(f){
      var el = document.querySelector('[data-line="' + i + '"][data-f="' + f + '"]');
      if(el) out[f] = el.value;
    });
    var ck = document.querySelector('[data-line="' + i + '"][data-f="returnReceived"]');
    if(ck) out.returnReceived = ck.checked;
    return out;
  });
}

function linesForCalc(){
  return _lines.map(function(l){
    return {
      id: l.id, productId: l.productId, qty: n2(l.qty), unitPrice: n2(l.unitPrice),
      unitCost: (l.unitCost === '' || l.unitCost === null || l.unitCost === undefined) ? null : n2(l.unitCost),
      returnQty: n2(l.returnQty), returnReceived: !!l.returnReceived
    };
  });
}

function readOrderHead(){
  function v(id){ var el = document.getElementById(id); return el ? el.value : ''; }
  function ck(id){ var el = document.getElementById(id); return el ? !!el.checked : false; }
  return {
    code: v('f_code').trim(), date: v('f_date'), platform: v('f_platform'),
    customer: v('f_customer').trim(), phone: v('f_phone').trim(),
    commission: n2(v('f_comm')), shipping: n2(v('f_ship')), otherCost: n2(v('f_other')),
    paid: n2(v('f_paid')), shipped: ck('f_shipped'), collected: ck('f_coll'),
    notes: v('f_notes').trim()
  };
}

function openOrderForm(id){
  _editOrderId = id || '';
  if(!state.products.length){
    openModal('<h3>' + esc(t('no_products')) + ' <button class="x" data-act="close-modal">✕</button></h3>' +
      '<div class="btnbar"><button class="btn pri" data-act="new-product">' + esc(t('stock_new')) + '</button></div>');
    return;
  }
  var o = id ? orderById(id) : null;
  var isNew = !o;
  var d = o ? JSON.parse(JSON.stringify(o)) : {
    id:'', code:'', date:todayISO(), platform:t('plat_amazon'), customer:'', phone:'',
    commission:'', shipping:'', otherCost:'', paid:0, shipped:false, collected:false, notes:''
  };
  _lines = (d.items && d.items.length ? d.items : [blankLine()]).map(function(l){ return Object.assign({}, l); });

  var platOpts = platforms().map(function(x){
    return '<option value="' + esc(x) + '"' + (x === d.platform ? ' selected' : '') + '>' + esc(x) + '</option>';
  }).join('');

  var h = '<h3>' + esc(isNew ? t('of_new') : t('of_edit')) + ' <button class="x" data-act="close-modal">✕</button></h3>';
  h += '<div class="grid2">';
  h += fld(t('fld_code'), inp('f_code', d.code, 'text', 'placeholder="ORD-1001"'));
  h += fld(t('fld_date'), inp('f_date', d.date, 'date'));
  h += fld(t('fld_platform'), '<select id="f_platform">' + platOpts + '</select>');
  h += '</div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0 8px;gap:8px;flex-wrap:wrap">' +
    '<div class="sec" style="margin:0">' + esc(t('items_title')) + '</div>' +
    '<button class="btn ghost sm" data-act="add-line">' + esc(t('add_line')) + '</button></div>';
  h += '<div id="lineRows"></div>';
  h += '<div class="grid2" style="margin-top:12px">';
  h += fld(t('fld_commission'), inp('f_comm', d.commission, 'number', 'min="0" step="0.01" inputmode="decimal"'));
  h += fld(t('fld_ship_cost'), inp('f_ship', d.shipping, 'number', 'min="0" step="0.01" inputmode="decimal"'));
  h += fld(t('fld_other'), inp('f_other', d.otherCost, 'number', 'min="0" step="0.01" inputmode="decimal"'));
  h += fld(t('fld_paid'), inp('f_paid', d.paid, 'number', 'min="0" step="0.01" inputmode="decimal"'));
  h += fld(t('fld_customer'), inp('f_customer', d.customer));
  h += fld(t('fld_phone'), inp('f_phone', d.phone, 'tel', 'inputmode="tel"'));
  h += '</div>';
  h += '<div class="grid2" style="margin-top:12px">' +
    '<label class="chk"><input type="checkbox" id="f_shipped"' + (d.shipped ? ' checked' : '') + '><span>' + esc(t('fld_shipped')) + '</span></label>' +
    '<label class="chk"><input type="checkbox" id="f_coll"' + (d.collected ? ' checked' : '') + '><span>' + esc(t('fld_collected')) + '</span></label>' +
    '</div>';
  h += '<div class="grid2" style="margin-top:12px">' + fld(t('fld_notes'), '<textarea id="f_notes">' + esc(d.notes) + '</textarea>') + '</div>';
  h += '<p class="hint" style="margin:10px 0 0">' + esc(t('of_hint_stock')) + ' · ' + esc(t('pay_partial_hint')) + '</p>';
  h += '<div class="calc" id="orderCalcBox" style="margin-top:12px"></div>';
  h += '<div id="orderWarn" style="margin-top:8px"></div>';
  h += '<div class="stickyfoot">' +
    '<button class="btn pri" data-act="save-order" data-id="' + esc(d.id) + '">' + esc(t('btn_save')) + '</button>' +
    (isNew ? '' : '<button class="btn ghost" data-act="print-order" data-id="' + esc(d.id) + '">' + IC.print + ' ' + esc(t('print')) + '</button>') +
    '<button class="btn ghost" data-act="close-modal">' + esc(t('btn_cancel')) + '</button>' +
    (isNew ? '' : '<button class="btn danger" data-act="del-order" data-id="' + esc(d.id) + '">' + esc(t('act_del')) + '</button>') +
    '</div>';
  openModal(h);
  renderLineRows();

  var host = document.getElementById('lineRows');
  function onLineChange(e){
    var el = e.target;
    if(!el || el.getAttribute('data-line') === null) return;
    var i = +el.getAttribute('data-line'), f = el.getAttribute('data-f');
    if(f === 'productId'){
      var p = productById(el.value);
      if(p){
        var priceEl = document.querySelector('[data-line="' + i + '"][data-f="unitPrice"]');
        var costEl = document.querySelector('[data-line="' + i + '"][data-f="unitCost"]');
        if(priceEl) priceEl.value = n2(p.price);
        if(costEl) costEl.value = n2(p.cost);
      }
    }
    syncLines();
    orderPreview();
  }
  host.addEventListener('input', onLineChange);
  host.addEventListener('change', onLineChange);

  var box = document.getElementById('orderCalcBox');
  box.addEventListener('input', orderPreview);
  box.addEventListener('change', orderPreview);
  ['f_comm','f_ship','f_other','f_paid'].forEach(function(x){
    document.getElementById(x).addEventListener('input', orderPreview);
  });
  document.getElementById('f_shipped').addEventListener('change', orderPreview);
  document.getElementById('f_coll').addEventListener('change', function(){
    if(this.checked){
      var head = readOrderHead();
      var c = orderCalc({items: linesForCalc(), commission:head.commission, shipping:head.shipping, otherCost:head.otherCost, paid:head.paid});
      if(c.revenue > 0) document.getElementById('f_paid').value = c.revenue;
    }
    orderPreview();
  });
  orderPreview();
}

function orderPreview(){
  var head = readOrderHead();
  syncLines();
  var items = linesForCalc();
  var c = orderCalc({items: items, commission: head.commission, shipping: head.shipping, otherCost: head.otherCost, paid: head.paid});

  c.lines.forEach(function(l, i){
    var el = document.getElementById('ltot_' + i);
    if(el) el.innerHTML = '<span class="ltr">' + fmt(l.gross) + '</span>';
  });

  var rows = c.lines.map(function(l, i){
    return '<tr><td>' + (i + 1) + '. ' + esc(l.name) + '</td>' +
      '<td class="num">' + fmtQty(l.qty) + '</td>' +
      '<td class="num">' + fmt(l.price) + '</td>' +
      '<td class="num">' + fmt(l.gross) + '</td>' +
      '<td class="num">' + (l.retQty ? fmtQty(l.retQty) : '—') + '</td>' +
      '<td class="num">' + fmt(l.revenue) + '</td></tr>';
  }).join('');

  var html = '<div style="font-weight:800;margin-bottom:6px">' + esc(t('calc_title')) + '</div>';
  html += '<div class="tblwrap" style="border:0;margin-bottom:8px"><table style="font-size:13px"><thead><tr>' +
    '<th>' + esc(t('th_prod')) + '</th><th>' + esc(t('th_qty')) + '</th><th>' + esc(t('th_price')) + '</th>' +
    '<th>' + esc(t('calc_gross')) + '</th><th>' + esc(t('th_ret')) + '</th><th>' + esc(t('th_total')) + '</th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  html += '<div class="row"><span>' + esc(t('calc_gross')) + '</span><span class="num">' + fmt(c.gross) + '</span></div>';
  if(c.retValue > 0) html += '<div class="row"><span>' + esc(t('calc_ret')) + '</span><span class="num">' + neg(c.retValue) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_rev')) + ' (' + fmtQty(c.netQty) + ' ' + esc(t('unit_piece')) + ')</span><span class="num">' + fmt(c.revenue) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_cogs')) + '</span><span class="num">' + neg(c.cogs) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_comm')) + '</span><span class="num">' + neg(c.commission) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_ship')) + '</span><span class="num">' + neg(c.shipping) + '</span></div>';
  if(c.other) html += '<div class="row"><span>' + esc(t('calc_other')) + '</span><span class="num">' + neg(c.other) + '</span></div>';
  html += '<div class="row tot"><span>' + esc(t('calc_profit')) + '</span><span class="num" style="color:' + (c.profit >= 0 ? '#15803d' : '#b91c1c') + '">' + fmt(c.profit) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_margin')) + '</span><span class="num">' + pct(c.margin) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_paid')) + '</span><span class="num">' + fmt(c.paid) + '</span></div>';
  html += '<div class="row"><span>' + esc(t('calc_due')) + '</span><span class="num" style="font-weight:700">' + fmt(c.remaining) + '</span></div>';
  if(c.over > 0) html += '<div class="row"><span>' + esc(t('pay_over')) + '</span><span class="num">' + fmt(c.over) + '</span></div>';
  var stockLines = c.lines.map(function(l){
    var st = l.product && l.product.id ? productStock(l.product) : {stock:0};
    return esc(l.name) + ': ' + fmtQty(st.stock) + ' ' + esc(t('unit_piece'));
  }).join(' · ');
  html += '<div class="formula">' + esc(t('calc_formula')) + '<br>' + esc(t('stock_now')) + ': ' + stockLines + '</div>';
  document.getElementById('orderCalcBox').innerHTML = html;

  var w = [];
  if(!items.length || !items.some(function(x){ return x.productId && x.qty > 0; })) w.push(t('no_items'));
  items.forEach(function(x){
    if(x.qty <= 0) w.push(t('warn_qty'));
    if(n2(x.returnQty) > x.qty) w.push(t('warn_ret'));
    if(x.productId && !head.shipped && x.qty > 0){
      var p = productById(x.productId);
      if(p && x.qty > productStock(p).stock) w.push(t('warn_stock') + ' (' + esc(p.name) + ': ' + fmtQty(productStock(p).stock) + ')');
    }
  });
  var dup = state.orders.filter(function(o){
    if(o.id === _editOrderId) return false;
    if(!head.customer || String(o.customer || '').trim() !== head.customer) return false;
    var ids = (o.items || []).map(function(it){ return it.productId; });
    return items.some(function(it){ return ids.indexOf(it.productId) !== -1; });
  });
  if(head.customer && dup.length) w.push(t('warn_dup'));
  document.getElementById('orderWarn').innerHTML = w.filter(function(x, i, a){ return a.indexOf(x) === i; })
    .map(function(x){ return '<div class="err">⚠ ' + x + '</div>'; }).join('');
}

function saveOrder(id){
  var head = readOrderHead();
  syncLines();
  var items = linesForCalc().filter(function(l){ return l.productId && l.qty > 0; });
  if(!items.length){ toast(t('no_items')); return; }
  if(!head.date) head.date = todayISO();
  if(!head.code){
    state.seq.order = n2(state.seq.order) + 1;
    head.code = 'ORD-' + state.seq.order;
  }
  var payload = {
    code: head.code, date: head.date, platform: head.platform, customer: head.customer, phone: head.phone,
    commission: head.commission, shipping: head.shipping, otherCost: head.otherCost, paid: head.paid,
    shipped: head.shipped, collected: head.collected, notes: head.notes, items: items
  };
  var target = id ? orderById(id) : null;
  if(target){
    Object.keys(payload).forEach(function(k){ target[k] = payload[k]; });
    if(target.shipped && !target.shippedDate) target.shippedDate = todayISO();
  } else {
    payload.id = uid('o');
    payload.shippedDate = payload.shipped ? todayISO() : '';
    state.orders.push(payload);
    target = payload;
  }
  var c = orderCalc(target);
  if(target.collected && c.revenue > 0 && n2(target.paid) < c.revenue) target.paid = c.revenue;
  save(); closeModal(); render(); toast(t('saved_ok'));
}

/* ============================================================
   7) المخزون والمنتجات
   ============================================================ */
function screenStock(){
  var h = '<section class="card"><h2>' + esc(t('stock_title')) +
    '<span class="sub">' + esc(t('kpi_stock')) + ': ' + money(totals().stockValue) + '</span>' +
    '<button class="btn pri" data-act="new-product">' + esc(t('stock_new')) + '</button></h2>';
  if(!state.products.length){
    h += '<div class="empty"><span class="big">' + IC.stock + '</span>' + esc(t('stock_empty')) + '<div class="hint">' + esc(t('stock_empty_body')) + '</div>' +
      '<div class="btnbar" style="justify-content:center;margin-top:12px"><button class="btn pri" data-act="new-product">' + esc(t('btn_start_product')) + '</button></div></div>';
  } else {
    h += '<div class="pcards">' + state.products.map(function(p){
      var st = productStock(p);
      var photo = p.photo ? '<img class="ph" src="' + safePhoto(p.photo) + '" alt="">' : '<div class="ph empty">' + IC.stock + '</div>';
      return '<div class="pcard">' + photo + '<div class="info">' +
        '<div class="nm">' + esc(p.name) + '</div>' +
        '<div class="st">' + esc(t('th_stock')) + ': <b>' + fmtQty(st.stock) + '</b> ' + esc(t('unit_piece')) + ' ' + stockBadge(p) + '</div>' +
        '<div class="st tiny">' + esc(t('th_cost')) + ': ' + fmt(n2(p.cost)) + ' · ' + esc(t('th_price')) + ': ' + fmt(n2(p.price)) + '</div>' +
        '<div class="acts">' +
          '<button class="btn ghost sm" data-act="edit-product" data-id="' + p.id + '">' + esc(t('act_edit')) + '</button>' +
          '<button class="btn ghost sm" data-act="add-stock" data-id="' + p.id + '">' + esc(t('stock_add_qty')) + '</button>' +
          '<button class="btn ghost sm" data-act="stock-detail" data-id="' + p.id + '">' + esc(t('sd_title')) + '</button>' +
          '<button class="btn danger sm" data-act="del-product" data-id="' + p.id + '">✕</button>' +
        '</div></div></div>';
    }).join('') + '</div>';
  }
  h += '</section>';
  return h;
}

var _photoTmp = '';
var _editOrderId = '';
function openProductForm(id){
  var p = id ? productById(id) : null;
  var isNew = !p;
  var d = p || {name:'', code:'', openQty:0, cost:'', price:'', threshold: state.settings.lowStock, notes:'', photo:''};
  _photoTmp = d.photo || '';
  var h = '<h3>' + esc(isNew ? t('pf_new') : t('pf_edit')) + ' <button class="x" data-act="close-modal">✕</button></h3>';
  h += '<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">' +
    '<div id="photoPrev">' + (_photoTmp ? '<img class="photo" src="' + safePhoto(_photoTmp) + '" alt="">' : '<div class="photo" style="display:flex;align-items:center;justify-content:center;color:#94a3b8">' + IC.stock + '</div>') + '</div>' +
    '<div style="flex:1"><div class="fld"><label>' + esc(t('fld_photo')) + '</label><input type="file" id="f_photo_file" accept="image/*"></div>' +
    '<button class="btn ghost sm" style="margin-top:6px" data-act="remove-photo">' + esc(t('photo_remove')) + '</button></div></div>';
  h += '<div class="grid2">';
  h += fld(t('fld_name'), inp('p_name', d.name));
  h += fld(t('fld_pcode'), inp('p_code', d.code));
  h += fld(t('fld_openqty'), inp('p_open', d.openQty, 'number', 'min="0" step="1" inputmode="numeric"'));
  h += fld(t('fld_cost'), inp('p_cost', d.cost, 'number', 'min="0" step="0.01" inputmode="decimal"'));
  h += fld(t('fld_price'), inp('p_price', d.price, 'number', 'min="0" step="0.01" inputmode="decimal"'));
  h += fld(t('fld_threshold'), inp('p_th', d.threshold, 'number', 'min="0" step="1" inputmode="numeric"'));
  h += '</div>';
  h += '<div class="grid2" style="margin-top:12px">' + fld(t('fld_prod_notes'), '<textarea id="p_notes">' + esc(d.notes) + '</textarea>') + '</div>';
  h += '<div class="stickyfoot">' +
    '<button class="btn pri" data-act="save-product" data-id="' + esc(p ? p.id : '') + '">' + esc(t('btn_save')) + '</button>' +
    '<button class="btn ghost" data-act="close-modal">' + esc(t('btn_cancel')) + '</button></div>';
  openModal(h);
  document.getElementById('f_photo_file').addEventListener('change', function(){
    var f = this.files && this.files[0];
    if(!f) return;
    shrinkImage(f, function(dataUrl){
      if(!dataUrl){ toast('الصورة مش مقروءة'); return; }
      _photoTmp = dataUrl;
      document.getElementById('photoPrev').innerHTML = '<img class="photo" src="' + dataUrl + '" alt="">';
    });
  });
}
function shrinkImage(file, cb){
  var reader = new FileReader();
  reader.onload = function(e){
    var img = new Image();
    img.onload = function(){
      var max = 420;
      var w = img.width, h = img.height;
      var sc = Math.min(1, max / Math.max(w, h));
      var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
      var cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, cw, ch);
      try{ cb(cv.toDataURL('image/jpeg', 0.62)); }catch(err){ cb(''); }
    };
    img.onerror = function(){ cb(''); };
    img.src = e.target.result;
  };
  reader.onerror = function(){ cb(''); };
  reader.readAsDataURL(file);
}
function saveProduct(id){
  function v(x){ var el = document.getElementById(x); return el ? el.value : ''; }
  var name = v('p_name').trim();
  if(!name){ toast(t('fld_name')); return; }
  var d = {
    name:name, code:v('p_code').trim(), openQty:n2(v('p_open')), cost:n2(v('p_cost')),
    price:n2(v('p_price')), threshold:n2(v('p_th')), notes:v('p_notes').trim(), photo:_photoTmp || ''
  };
  if(id){
    var p = productById(id);
    if(p) Object.keys(d).forEach(function(k){ p[k] = d[k]; });
  } else {
    d.id = uid('p');
    state.products.push(d);
  }
  save(); closeModal(); render(); toast(t('saved_ok'));
}

function openStockAdd(id){
  var p = productById(id);
  if(!p) return;
  var h = '<h3>' + esc(t('add_qty_title')) + ' <button class="x" data-act="close-modal">✕</button></h3>' +
    '<p class="hint" style="margin-top:0">' + esc(p.name) + ' · ' + esc(t('stock_now')) + ': ' + fmtQty(productStock(p).stock) + ' ' + esc(t('unit_piece')) + '</p>' +
    '<div class="grid2">' + fld(t('fld_add_qty'), inp('a_qty', 1, 'number', 'min="1" step="1" inputmode="numeric"')) +
    fld(t('fld_add_note'), inp('a_note', '')) + '</div>' +
    '<div class="stickyfoot"><button class="btn pri" data-act="save-stock-add" data-id="' + p.id + '">' + esc(t('btn_save')) + '</button>' +
    '<button class="btn ghost" data-act="close-modal">' + esc(t('btn_cancel')) + '</button></div>';
  openModal(h);
}
function saveStockAdd(id){
  var qty = n2(document.getElementById('a_qty').value);
  if(!(qty > 0)){ toast(t('warn_qty')); return; }
  state.stockAdds.push({id:uid('a'), productId:id, qty:qty, date:todayISO(), note:document.getElementById('a_note').value.trim()});
  save(); closeModal(); render(); toast(t('saved_ok'));
}

function openStockDetail(id){
  var p = productById(id);
  if(!p) return;
  var st = productStock(p);
  var h = '<h3>' + esc(t('sd_title')) + ' · ' + esc(p.name) + ' <button class="x" data-act="close-modal">✕</button></h3>' +
    '<div class="calc">' +
    '<div class="row"><span>' + esc(t('sd_open')) + '</span><span class="num">' + fmtQty(st.open) + '</span></div>' +
    '<div class="row"><span>' + esc(t('sd_adds')) + '</span><span class="num">' + (st.adds ? '+' + fmtQty(st.adds) : fmtQty(0)) + '</span></div>' +
    '<div class="row"><span>' + esc(t('sd_out')) + '</span><span class="num">' + (st.out ? '−' + fmtQty(st.out) : fmtQty(0)) + '</span></div>' +
    '<div class="row"><span>' + esc(t('sd_in')) + '</span><span class="num">' + (st.back ? '+' + fmtQty(st.back) : fmtQty(0)) + '</span></div>' +
    '<div class="row tot"><span>' + esc(t('sd_now')) + '</span><span class="num">' + fmtQty(st.stock) + ' ' + esc(t('unit_piece')) + '</span></div>' +
    '<div class="formula">' + esc(t('sd_formula')) + '</div></div>' +
    '<div class="stickyfoot"><button class="btn ghost" data-act="close-modal">' + esc(t('common_close')) + '</button></div>';
  openModal(h);
}

/* ============================================================
   8) التحصيل
   ============================================================ */
function screenPay(){
  var s = totals();
  var rows = state.orders.map(function(o){ return {o:o, c:orderCalc(o)}; })
    .filter(function(x){ return x.c.remaining > 0; })
    .sort(function(a,b){ return b.c.remaining - a.c.remaining; });
  var h = '<section class="card"><h2>' + esc(t('pay_title')) + '</h2><div class="kpis" style="margin-bottom:14px">' +
    kpi(t('pay_sum_paid'), money(s.paid), 'g', '') +
    kpi(t('pay_sum_due'), money(s.remaining), s.remaining > 0 ? 'r' : '', '') +
    kpi(t('pay_sum_orders'), String(rows.length), '', '') +
    '</div>';
  if(!rows.length){
    h += '<div class="empty"><span class="big">' + IC.pay + '</span>' + esc(t('pay_empty')) + '<div class="hint">' + esc(t('pay_empty_body')) + '</div></div>';
  } else {
    h += '<p class="hint" style="margin-top:0">' + esc(t('pay_partial_hint')) + '</p>';
    var body = rows.map(function(x){
      var o = x.o, c = x.c;
      return '<tr>' +
        '<td class="num" data-l="' + esc(t('th_code')) + '"><span class="ltr"><b>' + esc(o.code) + '</b></span><div class="tiny mut">' + dateShort(o.date) + '</div></td>' +
        '<td data-l="' + esc(t('th_customer')) + '">' + esc(o.customer || '—') + '<div class="tiny mut">' + esc(c.itemsLabel) + '</div></td>' +
        '<td class="num" data-l="' + esc(t('th_total')) + '">' + fmt(c.revenue) + '</td>' +
        '<td class="num" data-l="' + esc(t('th_paid')) + '">' + fmt(c.paid) + '</td>' +
        '<td class="num" data-l="' + esc(t('th_remaining')) + '"><b style="color:#b91c1c">' + fmt(c.remaining) + '</b></td>' +
        '<td class="acts" data-l=""><div class="btnbar" style="gap:5px;flex-wrap:nowrap">' +
          '<input id="pay_' + o.id + '" type="number" min="0" step="0.01" inputmode="decimal" placeholder="' + esc(t('pay_amount_ph')) + '" style="max-width:170px">' +
          '<button class="btn ghost sm" data-act="collect" data-id="' + o.id + '">' + esc(t('btn_save')) + '</button>' +
          '<button class="btn pri sm" data-act="collect-all" data-id="' + o.id + '">' + esc(t('collect_all')) + '</button>' +
        '</div></td></tr>';
    }).join('');
    h += '<div class="tblwrap"><table class="resp"><thead><tr>' +
      ['th_code','th_customer','th_total','th_paid','th_remaining','th_act'].map(function(k){ return '<th>' + esc(t(k)) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + body + '</tbody></table></div>';
  }
  h += '</section>';
  return h;
}

/* ============================================================
   9) المصاريف
   ============================================================ */
function cats(){ return [t('cat_pack'), t('cat_ads'), t('cat_ship'), t('cat_other')]; }
function screenExp(){
  var list = scopedExpenses().sort(function(a,b){ return String(b.date||'').localeCompare(String(a.date||'')); });
  var total = 0;
  list.forEach(function(e){ total += n2(e.amount); });
  var h = '<section class="card"><h2>' + esc(t('exp_title')) +
    '<span class="sub">' + esc(t('exp_total')) + ': ' + money(total) + '</span>' +
    '<button class="btn pri" data-act="new-expense">' + esc(t('exp_new')) + '</button></h2>';
  h += filterBar();
  if(!list.length){
    h += '<div class="empty"><span class="big">' + IC.exp + '</span>' + esc(t('exp_empty')) + '</div>';
  } else {
    var body = list.map(function(e){
      return '<tr><td class="num tiny" data-l="' + esc(t('th_exp_date')) + '">' + dateShort(e.date) + '</td>' +
        '<td data-l="' + esc(t('th_exp_desc')) + '">' + esc(e.desc || '—') + '</td>' +
        '<td data-l="' + esc(t('th_exp_cat')) + '"><span class="badge b-mut">' + esc(e.cat || '') + '</span></td>' +
        '<td class="num" data-l="' + esc(t('th_exp_amt')) + '"><b>' + fmt(e.amount) + '</b></td>' +
        '<td class="acts" data-l=""><button class="btn danger sm" data-act="del-expense" data-id="' + e.id + '">✕</button></td></tr>';
    }).join('');
    h += '<div class="tblwrap"><table class="resp"><thead><tr>' +
      ['th_exp_date','th_exp_desc','th_exp_cat','th_exp_amt','th_act'].map(function(k){ return '<th>' + esc(t(k)) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + body + '</tbody></table></div>';
  }
  h += '</section>';
  return h;
}
function openExpenseForm(){
  var cats_ = cats();
  var h = '<h3>' + esc(t('exp_new')) + ' <button class="x" data-act="close-modal">✕</button></h3><div class="grid2">' +
    fld(t('th_exp_date'), inp('e_date', todayISO(), 'date')) +
    fld(t('fld_amount'), inp('e_amount', '', 'number', 'min="0" step="0.01" inputmode="decimal"')) +
    fld(t('fld_desc'), inp('e_desc', '')) +
    fld(t('fld_cat'), '<select id="e_cat">' + cats_.map(function(c){ return '<option>' + esc(c) + '</option>'; }).join('') + '</select>') +
    '</div><div class="stickyfoot"><button class="btn pri" data-act="save-expense">' + esc(t('btn_save')) + '</button>' +
    '<button class="btn ghost" data-act="close-modal">' + esc(t('btn_cancel')) + '</button></div>';
  openModal(h);
}
function saveExpense(){
  var amount = n2(document.getElementById('e_amount').value);
  if(!(amount > 0)){ toast(t('warn_qty')); return; }
  state.expenses.push({id:uid('e'), date:document.getElementById('e_date').value || todayISO(),
    desc:document.getElementById('e_desc').value.trim(), cat:document.getElementById('e_cat').value, amount:amount});
  save(); closeModal(); render(); toast(t('saved_ok'));
}

/* ============================================================
   10) التقارير
   ============================================================ */
function screenRep(){
  var orders = scopedOrders(), exps = scopedExpenses();
  var s = totals(orders, exps);
  var prods = byProduct(orders), plats = byPlatform(orders);
  var h = '';
  if(!orders.length){
    return '<section class="card"><h2>' + esc(t('rep_title')) + '</h2>' + filterBar() +
      '<div class="empty"><span class="big">' + IC.rep + '</span>' + esc(t('rep_empty')) + '</div></section>';
  }
  h += '<section class="card"><h2>' + esc(t('rep_statement')) +
    '<span class="sub">' + esc(rangeLabel()) + '</span>' +
    '<button class="btn ghost" data-act="print-report">' + IC.print + ' ' + esc(t('print_report')) + '</button></h2>';
  h += filterBar();
  h += '<div class="calc">' +
    '<div class="row"><span>' + esc(t('rep_rev')) + '</span><span class="num">' + fmt(s.revenue) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_cogs')) + '</span><span class="num">' + neg(s.cogs) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_comm')) + '</span><span class="num">' + neg(s.commission) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_ship')) + '</span><span class="num">' + neg(s.shipping) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_other')) + '</span><span class="num">' + neg(s.other) + '</span></div>' +
    '<div class="row tot"><span>' + esc(t('rep_profit')) + '</span><span class="num">' + fmt(s.profit) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_exp')) + '</span><span class="num">' + neg(s.expenses) + '</span></div>' +
    '<div class="row tot"><span>' + esc(t('rep_net')) + '</span><span class="num" style="color:' + (s.net >= 0 ? '#15803d' : '#b91c1c') + '">' + fmt(s.net) + '</span></div>' +
    '<div class="formula">' + esc(t('eq_body')) + '</div></div>' +
    '<p class="hint" style="margin:10px 0 0">' + esc(t('rep_note')) + ' · ' + esc(t('filter_note')) + '</p></section>';

  var pRows = prods.map(function(m){
    return '<tr><td data-l="' + esc(t('th_prod')) + '">' + esc(m.name) + '</td>' +
      '<td class="num" data-l="' + esc(t('rep_qty_sold')) + '">' + fmtQty(m.qty) + '</td>' +
      '<td class="num" data-l="' + esc(t('rep_rev_col')) + '">' + fmt(m.revenue) + '</td>' +
      '<td class="num" data-l="' + esc(t('rep_profit_col')) + '"><span class="ltr">' + fmt(m.profit) + '</span></td>' +
      '<td class="num" data-l="' + esc(t('th_margin')) + '">' + pct(m.margin) + '</td>' +
      '<td class="num" data-l="' + esc(t('th_stock')) + '">' + fmtQty(m.stock) + '</td></tr>';
  }).join('');
  h += '<section class="card"><h2>' + esc(t('rep_by_prod')) + '</h2><div class="tblwrap"><table class="resp"><thead><tr>' +
    ['th_prod','rep_qty_sold','rep_rev_col','rep_profit_col','th_margin','th_stock'].map(function(k){ return '<th>' + esc(t(k)) + '</th>'; }).join('') +
    '</tr></thead><tbody>' + pRows + '</tbody></table></div></section>';

  var plRows = plats.map(function(m){
    return '<tr><td data-l="' + esc(t('th_platform')) + '">' + esc(m.name) + '</td>' +
      '<td class="num" data-l="' + esc(t('kpi_orders')) + '">' + m.count + '</td>' +
      '<td class="num" data-l="' + esc(t('rep_qty_sold')) + '">' + fmtQty(m.qty) + '</td>' +
      '<td class="num" data-l="' + esc(t('rep_rev_col')) + '">' + fmt(m.revenue) + '</td>' +
      '<td class="num" data-l="' + esc(t('rep_profit_col')) + '"><span class="ltr">' + fmt(m.profit) + '</span></td>' +
      '<td class="num" data-l="' + esc(t('th_margin')) + '">' + pct(m.margin) + '</td></tr>';
  }).join('');
  h += '<section class="card"><h2>' + esc(t('rep_by_plat')) + '</h2><div class="tblwrap"><table class="resp"><thead><tr>' +
    ['th_platform','kpi_orders','rep_qty_sold','rep_rev_col','rep_profit_col','th_margin'].map(function(k){ return '<th>' + esc(t(k)) + '</th>'; }).join('') +
    '</tr></thead><tbody>' + plRows + '</tbody></table></div></section>';
  return h;
}

/* ============================================================
   10-ب) الطباعة / PDF (مقاس A4)
   ============================================================ */
function doPrint(html){
  document.getElementById('printArea').innerHTML = html;
  window.print();
}
function printHead(title, right){
  return '<div class="phead"><div><div class="ptitle">' + esc(state.settings.shop || '') + '</div>' +
    '<div class="pmeta">' + esc(title) + '</div></div>' +
    '<div class="pmeta">' + right + '</div></div>';
}
function printOrder(id){
  var o = orderById(id);
  if(!o) return;
  var c = orderCalc(o);
  var rows = c.lines.map(function(l, i){
    return '<tr><td>' + (i + 1) + '. ' + esc(l.name) + '</td>' +
      '<td class="num">' + fmtQty(l.qty) + '</td>' +
      '<td class="num">' + fmt(l.price) + '</td>' +
      '<td class="num">' + fmt(l.gross) + '</td>' +
      '<td class="num">' + (l.retQty ? fmtQty(l.retQty) : '—') + '</td>' +
      '<td class="num">' + fmt(l.revenue) + '</td></tr>';
  }).join('');
  var h = printHead(t('print_order'), esc(o.code) + '<br>' + dateShort(o.date) + '<br>' + esc(o.platform || '') + '<br>' + esc(state.settings.currency));
  h += '<div class="prow"><span><b>' + esc(t('fld_customer')) + ':</b> ' + esc(o.customer || '—') + '</span>' +
       '<span><b>' + esc(t('fld_phone')) + ':</b> ' + esc(o.phone || '—') + '</span></div>';
  h += '<table class="ptable"><thead><tr><th>' + esc(t('th_prod')) + '</th><th>' + esc(t('th_qty')) + '</th>' +
    '<th>' + esc(t('th_price')) + '</th><th>' + esc(t('calc_gross')) + '</th><th>' + esc(t('th_ret')) + '</th><th>' + esc(t('th_total')) + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  h += '<div class="pbox">' +
    '<div class="prow"><span>' + esc(t('calc_gross')) + '</span><span class="num">' + fmt(c.gross) + '</span></div>' +
    (c.retValue > 0 ? '<div class="prow"><span>' + esc(t('calc_ret')) + '</span><span class="num">' + fmt(c.retValue) + '</span></div>' : '') +
    '<div class="prow tot"><span>' + esc(t('calc_rev')) + '</span><span class="num">' + fmt(c.revenue) + '</span></div>' +
    '<div class="prow"><span>' + esc(t('calc_paid')) + '</span><span class="num">' + fmt(c.paid) + '</span></div>' +
    '<div class="prow"><span>' + esc(t('calc_due')) + '</span><span class="num">' + fmt(c.remaining) + '</span></div>' +
    '</div>';
  h += '<div class="pbox">' +
    '<div class="prow"><span>' + esc(t('calc_cogs')) + '</span><span class="num">' + fmt(c.cogs) + '</span></div>' +
    '<div class="prow"><span>' + esc(t('calc_comm')) + '</span><span class="num">' + fmt(c.commission) + '</span></div>' +
    '<div class="prow"><span>' + esc(t('calc_ship')) + '</span><span class="num">' + fmt(c.shipping) + '</span></div>' +
    (c.other ? '<div class="prow"><span>' + esc(t('calc_other')) + '</span><span class="num">' + fmt(c.other) + '</span></div>' : '') +
    '<div class="prow tot"><span>' + esc(t('calc_profit')) + '</span><span class="num">' + fmt(c.profit) + '</span></div>' +
    '</div>';
  if(o.notes) h += '<div class="pnote">' + esc(o.notes) + '</div>';
  h += '<div class="pfoot">' + esc(t('print_foot')) + ' · ' + dateShort(todayISO()) + ' · ' + esc(t('print_items_hint')) + '</div>';
  doPrint(h);
}
function printReport(){
  var orders = scopedOrders(), exps = scopedExpenses();
  var s = totals(orders, exps);
  var prods = byProduct(orders), plats = byPlatform(orders);
  var h = printHead(t('rep_title'), esc(t('rep_period')) + ': ' + esc(rangeLabel()) + '<br>' + esc(state.settings.currency) + '<br>' + dateShort(todayISO()));
  h += '<table class="ptable"><tbody>' +
    '<tr><td>' + esc(t('rep_rev')) + '</td><td class="num">' + fmt(s.revenue) + '</td></tr>' +
    '<tr><td>' + esc(t('rep_cogs')) + '</td><td class="num">' + fmt(s.cogs) + '</td></tr>' +
    '<tr><td>' + esc(t('rep_comm')) + '</td><td class="num">' + fmt(s.commission) + '</td></tr>' +
    '<tr><td>' + esc(t('rep_ship')) + '</td><td class="num">' + fmt(s.shipping) + '</td></tr>' +
    '<tr><td>' + esc(t('rep_other')) + '</td><td class="num">' + fmt(s.other) + '</td></tr>' +
    '<tr><td><b>' + esc(t('rep_profit')) + '</b></td><td class="num"><b>' + fmt(s.profit) + '</b></td></tr>' +
    '<tr><td>' + esc(t('rep_exp')) + '</td><td class="num">' + fmt(s.expenses) + '</td></tr>' +
    '<tr><td><b>' + esc(t('rep_net')) + '</b></td><td class="num"><b>' + fmt(s.net) + '</b></td></tr>' +
    '</tbody></table>';
  h += '<table class="ptable"><thead><tr><th>' + esc(t('th_prod')) + '</th><th>' + esc(t('rep_qty_sold')) + '</th>' +
    '<th>' + esc(t('rep_rev_col')) + '</th><th>' + esc(t('rep_profit_col')) + '</th><th>' + esc(t('th_margin')) + '</th></tr></thead><tbody>' +
    prods.map(function(m){
      return '<tr><td>' + esc(m.name) + '</td><td class="num">' + fmtQty(m.qty) + '</td><td class="num">' + fmt(m.revenue) +
        '</td><td class="num">' + fmt(m.profit) + '</td><td class="num">' + pct(m.margin) + '</td></tr>';
    }).join('') + '</tbody></table>';
  h += '<table class="ptable"><thead><tr><th>' + esc(t('th_platform')) + '</th><th>' + esc(t('kpi_orders')) + '</th>' +
    '<th>' + esc(t('rep_rev_col')) + '</th><th>' + esc(t('rep_profit_col')) + '</th></tr></thead><tbody>' +
    plats.map(function(m){
      return '<tr><td>' + esc(m.name) + '</td><td class="num">' + m.count + '</td><td class="num">' + fmt(m.revenue) + '</td><td class="num">' + fmt(m.profit) + '</td></tr>';
    }).join('') + '</tbody></table>';
  h += '<div class="pfoot">' + esc(t('print_foot')) + ' · ' + esc(t('filter_note')) + '</div>';
  doPrint(h);
}

/* ============================================================
   11) التوقعات
   ============================================================ */
function outlookDefaults(){
  var s = totals();
  var n = Math.max(1, s.count);
  var avgPrice = s.netQty > 0 ? r2(s.revenue / s.netQty) : 0;
  var avgCost = s.netQty > 0 ? r2(s.cogs / s.netQty) : 0;
  var commPct = s.revenue > 0 ? r2(s.commission / s.revenue * 100) : 0;
  var avgShip = s.count > 0 ? r2(s.shipping / s.count) : 0;
  return {orders: s.count > 0 ? s.count : 20, price: avgPrice, cost: avgCost,
          commPct: commPct, ship: avgShip, fixed: s.expenses > 0 ? s.expenses : 0};
}
function screenOut(){
  var o = state.outlook;
  var h = '<section class="card"><h2>' + esc(t('out_title')) + '</h2>' +
    '<p class="hint" style="margin-top:0">' + esc(t('out_note')) + '</p>' +
    '<div class="btnbar" style="margin-bottom:12px"><button class="btn ghost sm" data-act="out-fill">' + esc(t('out_apply')) + '</button></div>' +
    '<div class="grid2" id="outForm">' +
    fld(t('out_orders'), inp('o_orders', o.orders, 'number', 'min="0" step="1" inputmode="numeric"')) +
    fld(t('out_price'), inp('o_price', o.price, 'number', 'min="0" step="0.01" inputmode="decimal"')) +
    fld(t('out_cost'), inp('o_cost', o.cost, 'number', 'min="0" step="0.01" inputmode="decimal"')) +
    fld(t('out_comm_pct'), inp('o_comm', o.commPct, 'number', 'min="0" max="100" step="0.1" inputmode="decimal"')) +
    fld(t('out_ship'), inp('o_ship', o.ship, 'number', 'min="0" step="0.01" inputmode="decimal"')) +
    fld(t('out_fixed'), inp('o_fixed', o.fixed, 'number', 'min="0" step="0.01" inputmode="decimal"')) +
    '</div><div class="calc" id="outBox" style="margin-top:14px"></div></section>';
  return h;
}
function outlookRecalc(){
  var box = document.getElementById('outBox');
  if(!box) return;
  function v(id){ var el = document.getElementById(id); return el ? n2(el.value) : 0; }
  var orders = v('o_orders'), price = v('o_price'), cost = v('o_cost'),
      commPct = v('o_comm'), ship = v('o_ship'), fixed = v('o_fixed');
  state.outlook = {orders:orders, price:price, cost:cost, commPct:commPct, ship:ship, fixed:fixed};
  var revenue = r2(orders * price);
  var cogs = r2(orders * cost);
  var comm = r2(revenue * commPct / 100);
  var shipTotal = r2(orders * ship);
  var profit = r2(revenue - cogs - comm - shipTotal - fixed);
  var margin = revenue > 0 ? r2(profit / revenue * 100) : 0;
  var unitContribution = r2(price - cost - (price * commPct / 100) - ship);
  var breakeven = unitContribution > 0 ? Math.ceil(fixed / unitContribution) : null;
  var scen = [0.9, 1, 1.1].map(function(k){
    var p = r2(price * k), rev = r2(orders * p), c2 = r2(rev * commPct / 100);
    var pr = r2(rev - cogs - c2 - shipTotal - fixed);
    return {label:(k === 1 ? 'زي ما هو' : (k < 1 ? '−10%' : '+10%')), price:p, profit:pr,
            margin: rev > 0 ? r2(pr / rev * 100) : 0};
  });
  var html = '<div style="font-weight:800;margin-bottom:6px">' + esc(t('out_res')) + '</div>' +
    '<div class="row"><span>' + esc(t('out_rev')) + ' = ' + fmtQty(orders) + ' × ' + fmt(price) + '</span><span class="num">' + fmt(revenue) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_cogs')) + ' = ' + fmtQty(orders) + ' × ' + fmt(cost) + '</span><span class="num">' + neg(cogs) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_comm')) + ' = ' + fmt(commPct) + '% × ' + fmt(revenue) + '</span><span class="num">' + neg(comm) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_ship')) + ' = ' + fmtQty(orders) + ' × ' + fmt(ship) + '</span><span class="num">' + neg(shipTotal) + '</span></div>' +
    '<div class="row"><span>' + esc(t('rep_exp')) + '</span><span class="num">' + neg(fixed) + '</span></div>' +
    '<div class="row tot"><span>' + esc(t('out_profit')) + '</span><span class="num" style="color:' + (profit >= 0 ? '#15803d' : '#b91c1c') + '">' + fmt(profit) + '</span></div>' +
    '<div class="row"><span>' + esc(t('out_margin')) + '</span><span class="num">' + pct(margin) + '</span></div>' +
    '<div class="row"><span>' + esc(t('out_be')) + '</span><span class="num">' + (breakeven === null ? '—' : fmtQty(breakeven) + ' ' + esc(t('unit_piece'))) + '</span></div>' +
    '<div class="formula">' + esc(t('out_be_note')) + '<br>' + esc(t('out_formula')) + '</div>';
  html += '<div style="font-weight:800;margin:12px 0 6px">' + esc(t('out_sens')) + '</div>' +
    '<div class="tblwrap" style="border:0"><table><thead><tr><th>' + esc(t('out_scen')) + '</th><th>' + esc(t('th_price')) + '</th><th>' + esc(t('rep_profit_col')) + '</th><th>' + esc(t('th_margin')) + '</th></tr></thead><tbody>' +
    scen.map(function(x){
      return '<tr><td>' + esc(x.label) + '</td><td class="num">' + fmt(x.price) + '</td><td class="num">' + fmt(x.profit) + '</td><td class="num">' + pct(x.margin) + '</td></tr>';
    }).join('') + '</tbody></table></div><div class="hint" style="margin-top:6px">' + esc(t('out_sens_note')) + '</div>';
  box.innerHTML = html;
}

/* ============================================================
   12) الإعدادات
   ============================================================ */
Object.assign(TXT, {
  about_open: ['لو الملف مش بيفتح على تليفونك، افتحه من تطبيق «الملفات» واختار إنه يتفتح بـ Chrome. ومن الكمبيوتر: دوس عليه مرتين وهيتفتح في المتصفح.', 'شرح طريقة فتح الملف على التليفون'],
  about_gaps: ['مفيش مزامنة بين الأجهزة (البيانات في المتصفح اللي بتفتح بيه، والنسخة الاحتياطية هي اللي بتنقلها)، ومفيش ربط تلقائي بحساب أمازون أو جوميا — الطلبات بتتسجل يدوي.', 'الحاجات اللي لسه مش موجودة في النسخة دي']
});
function screenSet(){
  var s = state.settings;
  var h = '';
  h += '<section class="card"><h2>' + esc(t('set_title')) + '</h2><div class="grid2">' +
    fld(t('set_shop'), inp('s_shop', s.shop)) +
    fld(t('set_currency'), inp('s_currency', s.currency)) +
    fld(t('set_threshold'), inp('s_th', s.lowStock, 'number', 'min="0" step="1"')) +
    '</div><div class="btnbar" style="margin-top:12px"><button class="btn pri" data-act="save-settings">' + esc(t('set_save')) + '</button></div></section>';

  h += '<section class="card"><h2>' + esc(t('set_account')) + '</h2>' +
    '<p class="hint" style="margin-top:0">' + esc(t('set_account_note')) + '</p>' +
    '<div class="kv"><span>' + esc(t('set_account_user')) + '</span><b dir="ltr">' + esc((session && session.email) || cloud.email || '—') + '</b></div>' +
    '<div class="kv"><span>' + esc(t('set_account_sync')) + '</span><b>' + esc(syncLabel()) + '</b></div>' +
    '<div class="btnbar" style="margin-top:10px">' +
    '<button class="btn ghost sm" data-act="sync-now">' + esc(t('set_sync_now')) + '</button>' +
    '<button class="btn danger sm" data-act="sign-out">' + esc(t('set_signout')) + '</button></div></section>';

  h += '<section class="card"><h2>' + esc(t('set_backup')) + '</h2>' +
    '<p class="hint" style="margin-top:0">' + esc(t('set_reset_note')) + '</p><div class="btnbar">' +
    '<button class="btn pri" data-act="export">' + esc(t('set_export')) + '</button>' +
    '<button class="btn ghost" data-act="import">' + esc(t('set_import')) + '</button>' +
    '<button class="btn danger" data-act="reset-all">' + esc(t('set_reset')) + '</button>' +
    '<input type="file" id="importFile" accept="application/json,.json" style="display:none">' +
    '</div><div class="btnbar" style="margin-top:10px"><button class="btn ghost sm" data-act="load-demo">' + esc(t('set_demo')) + '</button>' +
    '<span class="hint">' + esc(t('set_demo_note')) + '</span></div></section>';

  var keys = Object.keys(TXT).filter(function(k){ return TXT[k][0] !== ''; });
  var q = String(state.ui.textSearch || '').trim();
  if(q){
    keys = keys.filter(function(k){
      var cur = (s.text[k] !== undefined ? s.text[k] : TXT[k][0]);
      return (cur + ' ' + TXT[k][0] + ' ' + TXT[k][1] + ' ' + k).indexOf(q) !== -1;
    });
  }
  var rows = keys.map(function(k){
    var cur = (s.text[k] !== undefined ? s.text[k] : TXT[k][0]);
    var changed = (s.text[k] !== undefined);
    return '<div class="trow"><div class="d"><b>' + esc(TXT[k][1] || k) + '</b><br>' + esc(k) + (changed ? ' · <span style="color:#b45309">معدّل</span>' : '') + '</div>' +
      '<div style="display:flex;gap:6px"><input data-tkey="' + k + '" value="' + esc(cur) + '">' +
      (changed ? '<button class="btn ghost sm" data-act="text-reset" data-key="' + k + '">↺</button>' : '') + '</div></div>';
  }).join('');
  h += '<section class="card"><h2>' + esc(t('set_texts')) + ' <span class="sub">' + keys.length + '</span></h2>' +
    '<p class="hint" style="margin-top:0">' + esc(t('set_texts_note')) + '</p>' +
    '<div class="searchbar"><input id="textSearch" placeholder="' + esc(t('set_texts_search')) + '" value="' + esc(state.ui.textSearch) + '"></div>' +
    '<div class="list" style="max-height:520px;overflow:auto">' + rows + '</div></section>';

  h += '<section class="card"><h2>' + esc(t('set_about')) + '</h2><p class="hint" style="margin-top:0">' + esc(t('set_about_body')) + '</p>' +
    '<p class="hint" style="margin:8px 0 0">' + esc(t('about_open')) + '</p>' +
    '<p class="hint" style="margin:8px 0 0"><b>' + esc(t('not_in_v1')) + ':</b> ' + esc(t('about_gaps')) + '</p></section>';
  return h;
}

/* ============================================================
   13) الأحداث
   ============================================================ */
function goTab(k){
  state.ui.tab = k; save(); render();
  try{ window.scrollTo(0, 0); }catch(e){}
}

document.addEventListener('click', function(e){
  var el = e.target.closest ? e.target.closest('[data-act]') : null;
  if(!el) return;
  var a = el.getAttribute('data-act');
  var id = el.getAttribute('data-id') || '';
  if(a === 'overlay'){ if(e.target === el) closeModal(); return; }
  switch(a){
    case 'tab': goTab(el.getAttribute('data-tab')); break;
    case 'close-modal': closeModal(); break;

    case 'order-filter':
      state.ui.orderFilter = el.getAttribute('data-f'); save(); render(); break;
    case 'date-preset': {
      var pset = el.getAttribute('data-p');
      state.filter.preset = pset;
      if(pset === 'custom' && !state.filter.from && !state.filter.to){
        var r0 = monthRange(0);
        state.filter.from = r0.from; state.filter.to = r0.to;
      }
      save(); render(); break;
    }
    case 'add-line':
      syncLines();
      _lines.push(blankLine());
      renderLineRows();
      orderPreview();
      break;
    case 'del-line': {
      syncLines();
      var li = +el.getAttribute('data-i');
      _lines.splice(li, 1);
      if(!_lines.length) _lines.push(blankLine());
      renderLineRows();
      orderPreview();
      break;
    }
    case 'print-order': printOrder(id); break;
    case 'print-report': printReport(); break;

    case 'new-order': openOrderForm(''); break;
    case 'edit-order': openOrderForm(id); break;
    case 'save-order': saveOrder(id); break;
    case 'del-order': {
      if(!confirm(t('confirm_del'))) return;
      state.orders = state.orders.filter(function(o){ return o.id !== id; });
      save(); closeModal(); render(); toast(t('deleted_ok')); break;
    }
    case 'toggle-ship': {
      var o = orderById(id);
      if(o){ o.shipped = !o.shipped; if(o.shipped && !o.shippedDate) o.shippedDate = todayISO(); save(); render(); toast(t('saved_ok')); }
      break;
    }

    case 'new-product': openProductForm(''); break;
    case 'edit-product': openProductForm(id); break;
    case 'save-product': saveProduct(id); break;
    case 'del-product': {
      var used = state.orders.filter(function(o){
        return (o.items || []).some(function(it){ return it.productId === id; });
      }).length;
      var msg = used ? ('فيه ' + used + ' طلب مسجل على المنتج ده. تحذفه؟ الطلبات هتفضل موجودة.') : t('confirm_del');
      if(!confirm(msg)) return;
      state.products = state.products.filter(function(p){ return p.id !== id; });
      save(); render(); toast(t('deleted_ok')); break;
    }
    case 'add-stock': openStockAdd(id); break;
    case 'save-stock-add': saveStockAdd(id); break;
    case 'stock-detail': openStockDetail(id); break;
    case 'remove-photo':
      _photoTmp = '';
      document.getElementById('photoPrev').innerHTML = '<div class="photo" style="display:flex;align-items:center;justify-content:center;color:#94a3b8">' + IC.stock + '</div>';
      break;

    case 'collect': {
      var oo = orderById(id);
      var box = document.getElementById('pay_' + id);
      var amt = n2(box ? box.value : 0);
      if(!(amt > 0)){ toast(t('pay_amount_ph')); return; }
      oo.paid = r2(n2(oo.paid) + amt);
      var cc = orderCalc(oo);
      if(cc.remaining <= 0) oo.collected = true;
      save(); render(); toast(t('added_ok')); break;
    }
    case 'collect-all': {
      var o2 = orderById(id);
      var c2 = orderCalc(o2);
      o2.paid = c2.revenue; o2.collected = true;
      save(); render(); toast(t('added_ok')); break;
    }

    case 'new-expense': openExpenseForm(); break;
    case 'save-expense': saveExpense(); break;
    case 'del-expense': {
      if(!confirm(t('confirm_del'))) return;
      state.expenses = state.expenses.filter(function(x){ return x.id !== id; });
      save(); render(); toast(t('deleted_ok')); break;
    }

    case 'save-settings': {
      var sh = document.getElementById('s_shop').value.trim();
      var cu = document.getElementById('s_currency').value.trim();
      var th = n2(document.getElementById('s_th').value);
      state.settings.shop = sh || 'متجري';
      state.settings.currency = cu || t('currency_default');
      state.settings.lowStock = th >= 0 ? th : 3;
      save(); render(); toast(t('saved_settings')); break;
    }
    case 'sync-now': {
      pullAll().then(function(ok){ if(ok){ render(); toast(t('sync_now_done')); } });
      break;
    }
    case 'sign-out': doSignOut(); break;
    case 'export': exportBackup(); break;
    case 'backup-now': exportBackup(); break;
    case 'import': {
      var fi = document.getElementById('importFile');
      if(fi) fi.click();
      break;
    }
    case 'reset-all': {
      if(!confirm(t('reset_confirm'))) return;
      if(!confirm(t('confirm_del'))) return;
      state = blankState(); state.outlook = outlookDefaults();
      saveLocal(); render();
      replaceAll().then(function(ok){ if(ok) toast(t('reset_done')); }); break;
    }
    case 'load-demo': {
      if((state.products.length || state.orders.length) && !confirm('هيتم استبدال البيانات الحالية ببيانات تجريبية. متأكد؟')) return;
      seedDemo(); rekey(state); saveLocal(); goTab('home');
      replaceAll().then(function(ok){ if(ok) toast(t('saved_ok')); }); break;
    }
    case 'text-reset': {
      delete state.settings.text[el.getAttribute('data-key')];
      save(); render(); toast(t('saved_ok')); break;
    }
    case 'out-fill': {
      state.outlook = outlookDefaults(); save(); render(); break;
    }
  }
});

document.addEventListener('input', function(e){
  var el = e.target;
  if(!el || !el.id) return;
  if(el.id === 'orderSearch'){
    var pos = el.selectionStart;
    state.ui.orderSearch = el.value;
    render();
    var ni = document.getElementById('orderSearch');
    if(ni){ ni.focus(); try{ ni.setSelectionRange(pos, pos); }catch(err){} }
    return;
  }
  if(el.id === 'textSearch'){
    var p2 = el.selectionStart;
    state.ui.textSearch = el.value;
    render();
    var ni2 = document.getElementById('textSearch');
    if(ni2){ ni2.focus(); try{ ni2.setSelectionRange(p2, p2); }catch(err){} }
    return;
  }
  if(el.id.indexOf('o_') === 0){ outlookRecalc(); return; }
});

document.addEventListener('change', function(e){
  var el = e.target;
  if(!el) return;
  if(el.id === 'importFile'){ handleImport(el); return; }
  if(el.id === 'dFrom' || el.id === 'dTo'){
    state.filter.preset = 'custom';
    state.filter.from = (document.getElementById('dFrom') || {}).value || '';
    state.filter.to = (document.getElementById('dTo') || {}).value || '';
    save(); render(); return;
  }
  var tk = el.getAttribute && el.getAttribute('data-tkey');
  if(tk){
    var v = el.value;
    if(v.trim() === TXT[tk][0] || v.trim() === ''){ delete state.settings.text[tk]; }
    else { state.settings.text[tk] = v; }
    save();
    var sy = window.scrollY;
    render();
    try{ window.scrollTo(0, sy); }catch(e){}
    toast(t('saved_ok'));
  }
});

document.addEventListener('keydown', function(e){
  if(e.key === 'Escape') closeModal();
});

/* ============================================================
   14) النسخ الاحتياطي
   ============================================================ */
function exportBackup(){
  var data = JSON.stringify(state, null, 2);
  var blob = new Blob([data], {type:'application/json;charset=utf-8'});
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'mido-backup-' + todayISO() + '.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(function(){ URL.revokeObjectURL(url); if(a.parentNode) a.parentNode.removeChild(a); }, 1500);
  toast('اتنزلت نسخة احتياطية');
}
function handleImport(input){
  var f = input.files && input.files[0];
  if(!f) return;
  var reader = new FileReader();
  reader.onload = function(e){
    try{
      var raw = JSON.parse(e.target.result);
      if(!raw || !Array.isArray(raw.products) || !Array.isArray(raw.orders)) throw new Error('bad');
      if(!confirm('هيتم استبدال البيانات الحالية بالنسخة دي. متأكد؟')){ input.value = ''; return; }
      state = normalize(raw);
      if(!state.outlook) state.outlook = outlookDefaults();
      rekey(state);
      saveLocal(); render();
      replaceAll().then(function(ok){ if(ok) toast(t('imported_ok')); });
    }catch(err){ toast(t('import_err')); }
    input.value = '';
  };
  reader.readAsText(f);
}

/* ============================================================
   15) بيانات تجريبية (للتجربة فقط)
   ============================================================ */
function demoPhoto(ch, c1, c2){
  try{
    var cv = document.createElement('canvas');
    cv.width = 240; cv.height = 240;
    var g = cv.getContext('2d');
    var grd = g.createLinearGradient(0, 0, 240, 240);
    grd.addColorStop(0, c1); grd.addColorStop(1, c2);
    g.fillStyle = grd; g.fillRect(0, 0, 240, 240);
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.font = 'bold 110px "Noto Sans Arabic",Tahoma,Arial';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(ch, 120, 132);
    return cv.toDataURL('image/jpeg', 0.8);
  }catch(e){ return ''; }
}
function seedDemo(){
  state.products = [
    {id:'p-demo-1', name:'ساعة يد رجالي', code:'W-100', openQty:20, cost:100, price:250, threshold:3, notes:'', photo:demoPhoto('س', '#0f766e', '#0b4f4a')},
    {id:'p-demo-2', name:'سماعة بلوتوث', code:'S-220', openQty:10, cost:60, price:150, threshold:2, notes:'', photo:demoPhoto('ص', '#1d4ed8', '#1e3a8a')},
    {id:'p-demo-3', name:'باور بانك 10000', code:'P-310', openQty:4, cost:120, price:220, threshold:3, notes:'', photo:demoPhoto('ب', '#b45309', '#7c2d12')}
  ];
  state.orders = [
    {id:'o-demo-1', code:'ORD-1001', date:'2026-12-10', platform:'أمازون', customer:'عميل تجريبي 1', phone:'',
     commission:20, shipping:35, otherCost:0, paid:500, shipped:true, shippedDate:'2026-12-10', collected:true, notes:'',
     items:[{id:'it-d1', productId:'p-demo-1', qty:2, unitPrice:250, unitCost:100, returnQty:0, returnReceived:false}]},
    {id:'o-demo-2', code:'ORD-1002', date:'2026-12-11', platform:'جوميا', customer:'عميل تجريبي 2', phone:'',
     commission:15, shipping:30, otherCost:0, paid:50, shipped:true, shippedDate:'2026-12-11', collected:false, notes:'دفعت مقدم 50',
     items:[{id:'it-d2', productId:'p-demo-2', qty:1, unitPrice:150, unitCost:60, returnQty:0, returnReceived:false}]},
    {id:'o-demo-3', code:'ORD-1003', date:'2026-12-12', platform:'أمازون', customer:'عميل تجريبي 3', phone:'',
     commission:18, shipping:30, otherCost:0, paid:0, shipped:true, shippedDate:'2026-12-12', collected:false, notes:'العميل رجّع القطعة',
     items:[{id:'it-d3', productId:'p-demo-1', qty:1, unitPrice:240, unitCost:100, returnQty:1, returnReceived:true}]},
    {id:'o-demo-4', code:'ORD-1004', date:'2026-12-14', platform:'جوميا', customer:'عميل تجريبي 4', phone:'',
     commission:25, shipping:40, otherCost:0, paid:0, shipped:false, shippedDate:'', collected:false, notes:'',
     items:[{id:'it-d4', productId:'p-demo-3', qty:2, unitPrice:220, unitCost:120, returnQty:0, returnReceived:false}]},
    {id:'o-demo-5', code:'ORD-1005', date:'2026-12-15', platform:'أمازون', customer:'عميل تجريبي 5', phone:'',
     commission:30, shipping:45, otherCost:0, paid:100, shipped:true, shippedDate:'2026-12-15', collected:false, notes:'طلبت قطعتين مختلفين',
     items:[{id:'it-d5a', productId:'p-demo-1', qty:1, unitPrice:260, unitCost:100, returnQty:0, returnReceived:false},
            {id:'it-d5b', productId:'p-demo-2', qty:2, unitPrice:145, unitCost:60, returnQty:0, returnReceived:false}]}
  ];
  state.stockAdds = [];
  state.expenses = [
    {id:'e-demo-1', date:'2026-12-12', desc:'شنط تغليف', cat:'تغليف', amount:60},
    {id:'e-demo-2', date:'2026-12-13', desc:'إعلان ممول', cat:'إعلانات', amount:40}
  ];
  state.seq.order = 1005;
  state.settings.shop = state.settings.shop || 'متجري';
  state.outlook = outlookDefaults();
}

/* ============================================================
   15.5) السحابة: تسجيل الدخول والمزامنة مع Supabase
   ============================================================ */
var SUPA_URL = 'https://rpwvkqerrdpabnyfvilw.supabase.co';
var SUPA_KEY = 'sb_publishable_FzCtIaiflnGxNbaC7gKS9Q_Fcp6oiNK';
var SESSION_KEY = 'mido_inventory_session';
var LAST_EMAIL_KEY = 'mido_inventory_last_email';

var session = null;
var cloud = { status: 'idle', email: '', snapshot: null, pushing: false, pulling: false,
              dirty: false, timer: null, lastPull: 0, refreshTimer: null };

Object.assign(TXT, {
  login_title:      ['تسجيل الدخول', 'عنوان شاشة الدخول'],
  login_sub:        ['ادخل بإيميلك والباسورد عشان تفتح بياناتك من أي جهاز', 'السطر تحت عنوان شاشة الدخول'],
  login_email:      ['الإيميل', 'اسم خانة الإيميل'],
  login_pass:       ['الباسورد', 'اسم خانة الباسورد'],
  login_btn:        ['دخول', 'زرار الدخول'],
  login_wait:       ['بيدخل…', 'نص زرار الدخول وهو بيدخل'],
  login_err_empty:  ['اكتب الإيميل والباسورد', 'رسالة لو خانة فاضية'],
  login_err_creds:  ['الإيميل أو الباسورد غلط', 'رسالة لو البيانات غلط'],
  login_err_net:    ['مفيش اتصال بالسيرفر. اتأكد من النت وجرب تاني', 'رسالة لو النت واقف'],
  login_note:       ['نفس الحساب على أي جهاز بيفتح نفس البيانات', 'ملاحظة تحت زرار الدخول'],
  session_expired:  ['الجلسة خلصت. سجّل دخول تاني.', 'رسالة لما الجلسة تنتهي'],
  set_account:      ['الحساب والمزامنة', 'عنوان كارت الحساب في الإعدادات'],
  set_account_note: ['بياناتك محفوظة على السيرفر، وأي جهاز تدخل منه بنفس الحساب هتشوف نفس البيانات.', 'شرح تحت عنوان كارت الحساب'],
  set_account_user: ['الإيميل', 'اسم سطر الإيميل في كارت الحساب'],
  set_account_sync: ['حالة المزامنة', 'اسم سطر حالة المزامنة'],
  set_sync_now:     ['زامن دلوقتي', 'زرار المزامنة اليدوية'],
  set_signout:      ['تسجيل الخروج', 'زرار الخروج من الحساب'],
  sync_ok:          ['متزامن', 'نص حالة المزامنة لما كل حاجة مرفوعة'],
  sync_busy:        ['بيزامن…', 'نص حالة المزامنة وقت النقل'],
  sync_off:         ['مش متصل — التغييرات محفوظة على الجهاز', 'نص حالة المزامنة لو النت واقف'],
  logout_confirm:   ['تسجيل الخروج؟ البيانات هتفضل على السيرفر.', 'سؤال تأكيد الخروج'],
  upload_done:      ['بياناتك اللي على الجهاز اترفعت على الحساب', 'رسالة بعد رفع البيانات القديمة'],
  local_kept:       ['فيه بيانات على الجهاز مختلفة عن الحساب — اتحفظت في نسخة على الجهاز', 'رسالة لو الجهاز فيه بيانات مختلفة'],
  sync_now_done:    ['اتزامنت', 'رسالة بعد المزامنة اليدوية']
});

function cUuid(){
  try{
    if(window.crypto && crypto.randomUUID) return crypto.randomUUID();
    if(window.crypto && crypto.getRandomValues){
      var b = new Uint8Array(16);
      crypto.getRandomValues(b);
      b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
      var h = [];
      for(var i = 0; i < 16; i++) h.push((b[i] + 256).toString(16).slice(1));
      return h.slice(0,4).join('') + '-' + h.slice(4,6).join('') + '-' + h.slice(6,8).join('') + '-' + h.slice(8,10).join('') + '-' + h.slice(10,16).join('');
    }
  }catch(e){}
  var s = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){
    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 3 | 8);
    return v.toString(16);
  });
  return s;
}
function isUuid(s){ return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(s || '')); }

/* ---------- الجلسة ---------- */
function readSession(){
  try{ var raw = localStorage.getItem(SESSION_KEY); return raw ? JSON.parse(raw) : null; }catch(e){ return null; }
}
function writeSession(s){
  try{ if(s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY); }catch(e){}
}
function saveTokens(j){
  var exp = Date.now() + (n2(j.expires_in || 3600) - 90) * 1000;
  session = { access: j.access_token, refresh: j.refresh_token, exp: exp,
              email: (j.user && j.user.email) || (session && session.email) || '' };
  writeSession(session);
  cloud.email = session.email || '';
}
function authCall(path, body){
  return fetch(SUPA_URL + '/auth/v1/' + path, {
    method: 'POST',
    headers: { 'apikey': SUPA_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {})
  }).then(function(r){
    return r.text().then(function(tx){
      var j = {};
      try{ j = tx ? JSON.parse(tx) : {}; }catch(e){}
      return { ok: r.ok, status: r.status, body: j };
    });
  });
}
function signIn(email, pass){
  return authCall('token?grant_type=password', { email: email, password: pass }).then(function(res){
    if(!res.ok){
      var m = res.body.error_description || res.body.msg || res.body.error || ('HTTP ' + res.status);
      throw new Error(m);
    }
    saveTokens(res.body);
    try{ localStorage.setItem(LAST_EMAIL_KEY, email); }catch(e){}
    return true;
  });
}
function ensureToken(){
  if(!session) return Promise.reject({ auth: true });
  if(Date.now() < session.exp) return Promise.resolve(session.access);
  return authCall('token?grant_type=refresh_token', { refresh_token: session.refresh }).then(function(res){
    if(!res.ok) throw { auth: true };
    saveTokens(res.body);
    return session.access;
  });
}

/* ---------- REST ---------- */
function rest(method, path, body, prefer){
  return ensureToken().then(function(tok){
    var headers = { 'apikey': SUPA_KEY, 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json' };
    if(prefer) headers['Prefer'] = prefer;
    var opts = { method: method, headers: headers };
    if(body !== undefined) opts.body = JSON.stringify(body);
    return fetch(SUPA_URL + '/rest/v1/' + path, opts).then(function(r){
      return r.text().then(function(tx){
        if(r.status === 401) throw { auth: true };
        if(!r.ok) throw new Error(method + ' ' + path + ' → ' + r.status + ' ' + String(tx).slice(0, 200));
        if(!tx) return null;
        try{ return JSON.parse(tx); }catch(e){ return null; }
      });
    });
  });
}

/* ---------- الصفوف: من شكل التطبيق لشكل الجداول ---------- */
function rowProduct(p){
  return {
    id: p.id, name: String(p.name || ''), sku: p.code || null, photo_url: p.photo || null,
    cost_price: n2(p.cost), sale_price: n2(p.price), stock_qty: Math.round(n2(p.openQty)),
    threshold: (p.threshold === '' || p.threshold === null || p.threshold === undefined) ? null : Math.round(n2(p.threshold)),
    notes: p.notes || null, is_active: true
  };
}
function prodFromRow(r){
  return {
    id: r.id, name: r.name || '', code: r.sku || '', openQty: n2(r.stock_qty),
    cost: n2(r.cost_price), price: n2(r.sale_price),
    threshold: (r.threshold === null || r.threshold === undefined) ? null : n2(r.threshold),
    notes: r.notes || '', photo: r.photo_url || ''
  };
}
function rowOrder(o){
  var shipped = !!o.shipped, collected = !!o.collected;
  return {
    id: o.id, order_number: o.code || null, platform: o.platform || 'other',
    customer_name: o.customer || null, customer_phone: o.phone || null, customer_address: null,
    order_date: o.date || todayISO(),
    status: collected ? 'collected' : (shipped ? 'shipped' : 'new'),
    shipping_fee: n2(o.shipping), notes: o.notes || null,
    extra: { commission: n2(o.commission), other_cost: n2(o.otherCost), paid: n2(o.paid),
             shipped: shipped, collected: collected, shipped_date: o.shippedDate || '' }
  };
}
function orderFromRow(r){
  var x = (r.extra && typeof r.extra === 'object') ? r.extra : {};
  var st = r.status || 'new';
  return {
    id: r.id, code: r.order_number || '', date: r.order_date || '', platform: r.platform || 'other',
    customer: r.customer_name || '', phone: r.customer_phone || '', notes: r.notes || '',
    commission: n2(x.commission), shipping: n2(r.shipping_fee), otherCost: n2(x.other_cost),
    paid: n2(x.paid),
    shipped: (x.shipped === undefined) ? (st === 'shipped' || st === 'collected') : !!x.shipped,
    collected: (x.collected === undefined) ? (st === 'collected') : !!x.collected,
    shippedDate: x.shipped_date || '',
    items: []
  };
}
function rowItem(it, orderId){
  var p = productById(it.productId) || {};
  var hasCost = !(it.unitCost === null || it.unitCost === undefined || it.unitCost === '');
  return {
    id: it.id, order_id: orderId,
    product_id: (it.productId && isUuid(it.productId)) ? it.productId : null,
    product_name: String(p.name || '(منتج محذوف)'),
    quantity: Math.round(n2(it.qty)), unit_price: n2(it.unitPrice),
    unit_cost: hasCost ? n2(it.unitCost) : n2(p.cost),
    returned_qty: Math.round(n2(it.returnQty)),
    return_amount: r2(n2(it.returnQty) * n2(it.unitPrice)),
    return_reason: null, return_received: !!it.returnReceived
  };
}
function itemFromRow(r){
  return {
    id: r.id, productId: r.product_id || '', qty: n2(r.quantity), unitPrice: n2(r.unit_price),
    unitCost: (r.unit_cost === null || r.unit_cost === undefined) ? null : n2(r.unit_cost),
    returnQty: n2(r.returned_qty), returnReceived: !!r.return_received
  };
}
function rowAdd(a){
  return { id: a.id, product_id: a.productId || null, qty: Math.round(n2(a.qty)),
           note: a.note || null, added_at: a.date || todayISO() };
}
function addFromRow(r){
  return { id: r.id, productId: r.product_id || '', qty: n2(r.qty), date: r.added_at || '', note: r.note || '' };
}
function rowExp(e){
  return { id: e.id, title: e.desc || '', category: e.cat || null, amount: n2(e.amount),
           spent_at: e.date || todayISO(), notes: null };
}
function expFromRow(r){
  return { id: r.id, desc: r.title || '', cat: r.category || '', amount: n2(r.amount), date: r.spent_at || '' };
}
function settingsRow(){
  return { id: 1, data: {
    shop: state.settings.shop, currency: state.settings.currency,
    lowStock: n2(state.settings.lowStock), text: state.settings.text || {},
    outlook: state.outlook || null, seq: state.seq || { order: 1000 }
  } };
}

/* ---------- لقطة الحالة (للمقارنة وقت الرفع) ---------- */
function emptySnap(){ return { products: {}, orders: {}, items: {}, adds: {}, expenses: {}, settings: null }; }
function snapOf(st){
  var s = emptySnap();
  (st.products || []).forEach(function(p){ if(p.id) s.products[p.id] = rowProduct(p); });
  (st.orders || []).forEach(function(o){
    if(!o.id) return;
    s.orders[o.id] = rowOrder(o);
    (o.items || []).forEach(function(it){ if(it.id) s.items[it.id] = rowItem(it, o.id); });
  });
  (st.stockAdds || []).forEach(function(a){ if(a.id) s.adds[a.id] = rowAdd(a); });
  (st.expenses || []).forEach(function(e){ if(e.id) s.expenses[e.id] = rowExp(e); });
  s.settings = settingsRow();
  return s;
}

/* ---------- ترحيل المعرّفات القديمة لمعرّفات UUID ---------- */
function rekey(st){
  var pmap = {};
  (st.products || []).forEach(function(p){
    if(!isUuid(p.id)){ var nid = cUuid(); pmap[p.id] = nid; p.id = nid; }
  });
  (st.orders || []).forEach(function(o){
    if(!isUuid(o.id)) o.id = cUuid();
    (o.items || []).forEach(function(it){
      if(!isUuid(it.id)) it.id = cUuid();
      if(it.productId && pmap[it.productId]) it.productId = pmap[it.productId];
      else if(it.productId && !isUuid(it.productId)) it.productId = '';
    });
  });
  (st.stockAdds || []).forEach(function(a){
    if(!isUuid(a.id)) a.id = cUuid();
    if(a.productId && pmap[a.productId]) a.productId = pmap[a.productId];
    else if(a.productId && !isUuid(a.productId)) a.productId = '';
  });
  (st.expenses || []).forEach(function(e){ if(!isUuid(e.id)) e.id = cUuid(); });
  return st;
}

/* ---------- الرفع ---------- */
function diffRows(now, prev){
  var up = [], del = [];
  Object.keys(now).forEach(function(id){
    if(!prev[id] || JSON.stringify(prev[id]) !== JSON.stringify(now[id])) up.push(now[id]);
  });
  Object.keys(prev).forEach(function(id){ if(!now[id]) del.push(id); });
  return { up: up, del: del };
}
function pushTable(table, d){
  var chain = Promise.resolve();
  if(d.up.length) chain = chain.then(function(){ return rest('POST', table, d.up, 'resolution=merge-duplicates,return=minimal'); });
  if(d.del.length) chain = chain.then(function(){ return rest('DELETE', table + '?id=in.(' + d.del.join(',') + ')', undefined, 'return=minimal'); });
  return chain;
}
function pushAll(){
  if(!session || cloud.pushing || cloud.pulling) return Promise.resolve(false);
  rekey(state);
  var now = snapOf(state);
  var prev = cloud.snapshot || emptySnap();
  var dp = diffRows(now.products, prev.products);
  var doo = diffRows(now.orders, prev.orders);
  var di = diffRows(now.items, prev.items);
  var da = diffRows(now.adds, prev.adds);
  var de = diffRows(now.expenses, prev.expenses);
  var settingsChanged = JSON.stringify(now.settings) !== JSON.stringify(prev.settings);
  cloud.pushing = true;
  setSync('busy');
  return pushTable('products', dp)
    .then(function(){ return pushTable('orders', doo); })
    .then(function(){ return pushTable('expenses', de); })
    .then(function(){ return pushTable('stock_adds', da); })
    .then(function(){ return pushTable('order_items', di); })
    .then(function(){
      if(!settingsChanged) return null;
      return rest('POST', 'app_settings', [now.settings], 'resolution=merge-duplicates,return=minimal');
    })
    .then(function(){
      cloud.snapshot = now;
      cloud.dirty = false;
      setSync('ok');
      return true;
    })
    .catch(function(err){
      if(err && err.auth){ signedOut(); return false; }
      cloud.dirty = true;
      setSync('off');
      return false;
    })
    .then(function(v){ cloud.pushing = false; return v; });
}
function cloudDirty(){
  if(!session) return;
  cloud.dirty = true;
  clearTimeout(cloud.timer);
  cloud.timer = setTimeout(function(){ pushAll(); }, 500);
}

/* ---------- السحب ---------- */
function pullAll(){
  if(!session) return Promise.resolve(false);
  if(cloud.pulling) return Promise.resolve(false);
  cloud.pulling = true;
  setSync('busy');
  return Promise.all([
    rest('GET', 'products?select=*&order=created_at.asc'),
    rest('GET', 'orders?select=*&order=order_date.asc'),
    rest('GET', 'order_items?select=*'),
    rest('GET', 'stock_adds?select=*&order=added_at.asc'),
    rest('GET', 'expenses?select=*&order=spent_at.asc'),
    rest('GET', 'app_settings?select=*&id=eq.1')
  ]).then(function(res){
    var products = res[0] || [], orders = res[1] || [], items = res[2] || [];
    var adds = res[3] || [], exps = res[4] || [], st = res[5] || [];
    var ui = state.ui, filter = state.filter;
    var next = blankState();
    next.ui = Object.assign(next.ui, ui || {});
    next.filter = Object.assign(next.filter, filter || {});
    next.products = products.map(prodFromRow);
    next.orders = orders.map(orderFromRow);
    var byId = {};
    next.orders.forEach(function(o){ byId[o.id] = o; });
    items.forEach(function(r){ var o = byId[r.order_id]; if(o) o.items.push(itemFromRow(r)); });
    next.stockAdds = adds.map(addFromRow);
    next.expenses = exps.map(expFromRow);
    if(st.length && st[0] && st[0].data && typeof st[0].data === 'object'){
      var d = st[0].data;
      if(d.shop) next.settings.shop = d.shop;
      if(d.currency) next.settings.currency = d.currency;
      if(d.lowStock !== null && d.lowStock !== undefined) next.settings.lowStock = n2(d.lowStock);
      if(d.text && typeof d.text === 'object') next.settings.text = d.text;
      if(d.outlook) next.outlook = d.outlook;
      if(d.seq) next.seq = Object.assign(next.seq, d.seq);
    }
    state = next;
    cloud.snapshot = snapOf(state);
    cloud.lastPull = Date.now();
    saveLocal();
    setSync('ok');
    return true;
  }).catch(function(err){
    if(err && err.auth){ signedOut(); return false; }
    setSync('off');
    return false;
  }).then(function(v){ cloud.pulling = false; return v; });
}

/* ---------- استبدال كل البيانات (استيراد / تصفير / بيانات تجريبية) ---------- */
function replaceAll(){
  if(!session){ save(); return Promise.resolve(false); }
  setSync('busy');
  return rest('DELETE', 'order_items?id=not.is.null', undefined, 'return=minimal')
    .then(function(){ return rest('DELETE', 'orders?id=not.is.null', undefined, 'return=minimal'); })
    .then(function(){ return rest('DELETE', 'stock_adds?id=not.is.null', undefined, 'return=minimal'); })
    .then(function(){ return rest('DELETE', 'expenses?id=not.is.null', undefined, 'return=minimal'); })
    .then(function(){ return rest('DELETE', 'products?id=not.is.null', undefined, 'return=minimal'); })
    .then(function(){
      cloud.snapshot = emptySnap();
      saveLocal();
      return pushAll();
    })
    .catch(function(err){
      if(err && err.auth) signedOut();
      else setSync('off');
      return false;
    });
}

/* ---------- حالة المزامنة في الشريط العلوي ---------- */
function syncLabel(){
  if(cloud.status === 'ok') return t('sync_ok');
  if(cloud.status === 'busy') return t('sync_busy');
  return t('sync_off');
}
function setSync(s){
  cloud.status = s;
  var pill = document.getElementById('syncPill');
  if(!pill) return;
  if(!session){ pill.hidden = true; return; }
  pill.hidden = false;
  pill.textContent = syncLabel();
  pill.className = 'pill sync ' + (s === 'ok' ? 'ok' : (s === 'busy' ? 'busy' : 'off'));
}

/* ---------- شاشة الدخول ---------- */
function showLogin(msg){
  stopRefresh();
  document.body.classList.add('auth');
  var host = document.getElementById('authScreen');
  if(host) host.hidden = false;
  var em = document.getElementById('authEmail');
  if(em && !em.value){
    try{ em.value = localStorage.getItem(LAST_EMAIL_KEY) || ''; }catch(e){}
  }
  var err = document.getElementById('authErr');
  if(err){
    if(msg){ err.textContent = msg; err.hidden = false; } else { err.hidden = true; }
  }
  var pw = document.getElementById('authPass');
  if(pw) pw.value = '';
}
function hideLogin(){
  document.body.classList.remove('auth');
  var host = document.getElementById('authScreen');
  if(host) host.hidden = true;
}
function submitLogin(){
  var em = document.getElementById('authEmail');
  var pw = document.getElementById('authPass');
  var err = document.getElementById('authErr');
  var btn = document.getElementById('authBtn');
  var email = em ? em.value.trim() : '';
  var pass = pw ? pw.value : '';
  if(err){ err.hidden = true; }
  if(!email || !pass){
    if(err){ err.textContent = t('login_err_empty'); err.hidden = false; }
    return;
  }
  if(btn){ btn.disabled = true; btn.textContent = t('login_wait'); }
  signIn(email, pass)
    .then(function(){ return afterSignIn(); })
    .then(function(){
      hideLogin();
      if(pw) pw.value = '';
      render();
      startRefresh();
      toast('أهلاً بيك');
    })
    .catch(function(e){
      var m = String((e && (e.message || e.msg)) || '');
      if(/invalid|credential|grant|invalid_grant|user not found/i.test(m)) m = t('login_err_creds');
      else if(/fetch|network|failed/i.test(m)) m = t('login_err_net');
      else if(!m) m = t('login_err_net');
      if(err){ err.textContent = m; err.hidden = false; }
    })
    .then(function(){ if(btn){ btn.disabled = false; btn.textContent = t('login_btn'); } });
}
function signedOut(){
  session = null;
  writeSession(null);
  cloud.snapshot = null;
  cloud.email = '';
  setSync('off');
  showLogin(t('session_expired'));
}

/* ---------- بصمة البيانات: للمقارنة بين بيانات الجهاز والسيرفر ---------- */
function stateSig(st){
  try{
    var p = (st.products || []).map(function(x){ return [x.id, x.name, n2(x.openQty), n2(x.cost), n2(x.price)].join('|'); }).sort();
    var o = (st.orders || []).map(function(x){ return [x.id, x.code, x.customer, (x.items || []).length, n2(x.paid)].join('|'); }).sort();
    var e = (st.expenses || []).map(function(x){ return [x.id, x.desc, n2(x.amount)].join('|'); }).sort();
    var s = (st.stockAdds || []).map(function(x){ return [x.id, x.productId, n2(x.qty)].join('|'); }).sort();
    return JSON.stringify([p, o, e, s]);
  }catch(err){ return String(Date.now()); }
}

/* ---------- بعد الدخول: سحب + رفع بيانات الجهاز لو السيرفر فاضي ---------- */
function afterSignIn(){
  var cached = state;
  return pullAll().then(function(ok){
    if(!ok) return false;
    var dbEmpty = !state.products.length && !state.orders.length &&
                  !state.expenses.length && !state.stockAdds.length;
    var hasLocal = cached && (((cached.products || []).length) || ((cached.orders || []).length) ||
                              ((cached.expenses || []).length));
    if(dbEmpty && hasLocal){
      var ui = state.ui, filter = state.filter;
      state = normalize(cached);
      state.ui = ui; state.filter = filter;
      rekey(state);
      cloud.snapshot = emptySnap();
      saveLocal();
      render();
      return pushAll().then(function(v){ if(v) toast(t('upload_done')); return v; });
    }
    if(!dbEmpty && hasLocal){
      if(stateSig(cached) !== stateSig(state)){
        try{
          localStorage.setItem('mido_inventory_local_backup_' + todayISO() + '_' + Date.now().toString(36), JSON.stringify(cached));
        }catch(e){}
        toast(t('local_kept'));
      }
    }
    return true;
  });
}

/* ---------- تحديث دوري من السيرفر ---------- */
function startRefresh(){
  stopRefresh();
  cloud.refreshTimer = setInterval(maybePull, 10000);
}
function stopRefresh(){
  if(cloud.refreshTimer){ clearInterval(cloud.refreshTimer); cloud.refreshTimer = null; }
}
function maybePull(){
  if(!session || cloud.pulling || cloud.pushing || cloud.dirty) return;
  if(document.hidden) return;
  var host = document.getElementById('modalHost');
  if(host && host.innerHTML.trim()) return;
  var ae = document.activeElement;
  if(ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
  if(Date.now() - cloud.lastPull < 9000) return;
  var y = 0;
  try{ y = window.scrollY; }catch(e){}
  pullAll().then(function(ok){
    if(!ok) return;
    render();
    try{ window.scrollTo(0, y); }catch(e){}
  });
}

/* ---------- الخروج ---------- */
function doSignOut(){
  if(!confirm(t('logout_confirm'))) return;
  var tok = session && session.access;
  session = null;
  writeSession(null);
  cloud.snapshot = null;
  cloud.email = '';
  if(tok){
    try{
      fetch(SUPA_URL + '/auth/v1/logout', { method: 'POST', headers: { 'apikey': SUPA_KEY, 'Authorization': 'Bearer ' + tok } }).catch(function(){});
    }catch(e){}
  }
  setSync('off');
  showLogin('');
}

/* ---------- ربط شاشة الدخول ---------- */
(function wireLogin(){
  var btn = document.getElementById('authBtn');
  if(btn) btn.addEventListener('click', function(e){ e.preventDefault(); submitLogin(); });
  var pw = document.getElementById('authPass');
  if(pw) pw.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); submitLogin(); } });
  var em = document.getElementById('authEmail');
  if(em) em.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); if(pw) pw.focus(); } });
})();

/* ---------- الإقلاع ---------- */
function boot(){
  session = readSession();
  if(!session){ showLogin(''); return; }
  cloud.email = session.email || '';
  hideLogin();
  setSync('busy');
  afterSignIn().then(function(){
    if(!session) return;
    render();
    startRefresh();
  });
}


/* ============================================================
   16) التشغيل
   ============================================================ */
state = load();
if(!state) state = blankState();
if(!state.outlook) state.outlook = outlookDefaults();

try{
  var params = new URLSearchParams(location.search || '');
  if(params.get('demo') === '1' && !state.orders.length && !state.products.length){
    seedDemo(); save();
  }
  if(params.get('tab')) state.ui.tab = params.get('tab');
}catch(e){}

window.APP = {
  get state(){ return state; },
  save: save, render: render, goTab: goTab,
  orderCalc: orderCalc, productStock: productStock, totals: totals,
  byProduct: byProduct, byPlatform: byPlatform,
  seedDemo: seedDemo, blankState: blankState, outlookDefaults: outlookDefaults,
  outlookRecalc: outlookRecalc, exportBackup: exportBackup,
  money: money, fmt: fmt, t: t, TXT: TXT, DB_KEY: DB_KEY,
  openOrderForm: openOrderForm, saveOrder: saveOrder, readOrderHead: readOrderHead, linesForCalc: linesForCalc, syncLines: syncLines,
  openProductForm: openProductForm, saveProduct: saveProduct,
  openStockDetail: openStockDetail, openStockAdd: openStockAdd,
  printOrder: printOrder, printReport: printReport, doPrint: doPrint,
  normalize: normalize, allocateShares: allocateShares,
  scopedOrders: scopedOrders, scopedExpenses: scopedExpenses, currentRange: currentRange,
  filterBar: filterBar, monthRange: monthRange,
  openExpenseForm: openExpenseForm, saveExpense: saveExpense, closeModal: closeModal,
  load: load,
  pullAll: pullAll, pushAll: pushAll, signIn: signIn, doSignOut: doSignOut,
  cloudInfo: function(){ return { status: cloud.status, email: cloud.email, dirty: cloud.dirty, snapshot: !!cloud.snapshot, session: !!session }; }
};

window.addEventListener('error', function(ev){
  try{
    var v = document.getElementById('view');
    if(v && !v.innerHTML.trim()) v.innerHTML = '<section class="card"><h2>حصل خطأ في العرض</h2><p class="hint">اقفل الصفحة وافتحها تاني. بياناتك محفوظة.</p></section>';
  }catch(e){}
});

render();
boot();
})();
