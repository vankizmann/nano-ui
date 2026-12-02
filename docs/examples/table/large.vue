<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Draggable">
                <n-switch v-model="binds.allowDrag">Activate drag and drop</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-table style="height: 600px;" v-model:items="items" v-bind="binds">
                <n-table-column label="Image" type="image" prop="image" :fixed-width="90" />
                <n-table-column label="Name" type="string" prop="name" />
                <n-table-column label="ID" type="string" prop="id" />
            </n-table>
        </div>
    </n-form>
</template>

<script>
import { markRaw } from "vue";
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { largeList } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                filter: [], renderHandle: true, childProp: 'cities', allowDrag: true, itemHeight: 80,
            },
            items: markRaw(largeList(2000)),
        };
    },

};
</script>