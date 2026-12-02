<template>
    <div class="demo-display">
        <div class="demo-row">
            <n-button type="primary" @click="rows += 1">Add row</n-button>
            <n-button type="default" :disabled="rows === 1" @click="rows -= 1">Remove row</n-button>
        </div>
        <n-scrollbar class="demo-box" style="max-height: 200px; margin-top: 16px" :overflow-x="false">
            <div style="padding: 20px">
                <div v-for="row in rows" :key="row" style="line-height: 32px">Row {{ row }}</div>
            </div>
        </n-scrollbar>
    </div>
</template>

<script>
export default {

    data()
    {
        return {
            rows: 3,
        };
    },

};
</script>