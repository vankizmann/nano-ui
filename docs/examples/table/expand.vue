<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Draggable">
                <n-switch v-model="binds.allowDrag">Activate drag and drop</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-table style="height: 600px;" v-model:items="items" :render-expand="true" v-bind="binds">
                <n-table-column label="Name" type="string" prop="name" :sort="true" :filter="true" />
                <n-table-column label="Population" type="string" prop="population" :sort="true" :filter="true" />
                <n-table-column label="Size" type="string" prop="size" :sort="true" :filter="true" />
                <n-table-column label="Image" type="image" prop="flag" :fixed-width="90" />
            </n-table>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { chunkedList } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                filter: [], renderHandle: true, childProp: 'cities', allowDrag: true, itemHeight: 80,
            },
            items: chunkedList()[1],
        };
    },

};
</script>