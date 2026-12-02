<template>
    <div class="demo-display">
        <div class="demo-box" style="height: 300px;">
            <n-draglist style="height: 100%;" v-model:items="items" :render-select="true">
                <template #default="{ item }">
                    <div style="margin: auto 10px;">{{ item.title }}</div>
                </template>
            </n-draglist>
        </div>
    </div>
</template>

<script>
export default {

    data()
    {
        return {
            items: Array.from({ length: 200 }, (value, index) => {
                return { id: `item-${index}`, title: `foo-${index}` };
            }),
        };
    },

};
</script>