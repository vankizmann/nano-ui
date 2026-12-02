<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Grid">
                <n-switch v-model="binds.grid">Render as grid</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <h3>10 000 items</h3>
            <div class="demo-box" style="height: 400px;">
                <n-virtualbar style="height: 100%;" :items="items" :grid="binds.grid" :item-height="binds.grid ? 120 : 40" :item-width="120">
                    <template #default="{ value }">
                        <div style="display: flex; align-items: center; padding: 4px 12px;">{{ value.name }}</div>
                    </template>
                </n-virtualbar>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { largeList } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                grid: false,
            },
        };
    },

    computed: {

        items()
        {
            return largeList(10000);
        },

    },

};
</script>