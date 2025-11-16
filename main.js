const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
// متغير لحفظ التعبير الرياضي الحالي
let currentExpression = '';
// 2. دالة التعامل مع الضغط على الأزرار
function handleButtonClick(value) {
    if (value === 'clear') {
        // زر AC: مسح كل شيء
        currentExpression = '';
        display.value = '0';
    } else if (value === 'del') {
        // زر DEL: حذف آخر حرف
        currentExpression = currentExpression.slice(0, -1);
        display.value = currentExpression || '0'; // إذا كان فارغًا، أظهر '0'
    } else if (value === '=') {
        // زر يساوي: تقييم التعبير الرياضي
        try {
            // استخدام دالة eval() لتقييم السلسلة الرياضية
            // (ملاحظة: eval يجب استخدامه بحذر، لكنه شائع في الآلات الحاسبة البسيطة)
            const result = eval(currentExpression);
            currentExpression = String(result);
            display.value = result;
        } catch (error) {
            // في حالة وجود خطأ رياضي
            display.value = 'خطأ';
            currentExpression = '';
        }
    } else {
        // الأرقام والعمليات الرياضية الأخرى
        // منع ظهور '0' في البداية عند الضغط على رقم
        if (display.value === '0' && value !== '.') {
            currentExpression = value;
        } else {
            currentExpression += value;
        }
        display.value = currentExpression;
    }
}
// 3. إضافة مستمعي الأحداث لجميع الأزرار
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // قيمة الزر مخزنة في خاصية data-value
        const buttonValue = button.getAttribute('data-value');
        handleButtonClick(buttonValue);
});
});
