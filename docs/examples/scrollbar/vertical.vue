<template>
    <div class="demo-display">
        <n-scrollbar class="demo-box" style="height: 300px" :overflow-x="false">
            <div style="width: 1200px; height: 1200px; padding: 20px">
                <strong>Scrollable content</strong>
                <p>This content only scrolls vertically; the overflow to the right is cut off.</p>
            </div>
        </n-scrollbar>
    </div>
</template>