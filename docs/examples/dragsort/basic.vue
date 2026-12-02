<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Collapse">
                <n-switch v-model="binds.renderCollapse">Show collapse</n-switch>
            </n-form-item>
            <n-form-item label="Delete">
                <n-switch v-model="binds.renderDelete">Show a delete button</n-switch>
            </n-form-item>
            <n-form-item label="Confirm">
                <n-switch v-model="binds.confirmDelete">Ask before deleting</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button size="sm" type="primary" :glass="true" @click="openAll">Open all</n-button>
                <n-button size="sm" type="primary" :glass="true" @click="form.collapse = []">Close all</n-button>
            </div>
            <div class="demo-box" style="height: 480px; margin-top: 16px;">
                <n-dragsort style="height: 100%;" v-model:items="form.items" v-model:collapse="form.collapse" v-bind="binds">
                    <template #default="{ item }">
                        <div style="display: flex; align-items: center; min-height: 42px; padding: 0 12px;">
                            {{ item.name }}
                        </div>
                    </template>
                    <template #content="{ item }">
                        <div v-if="item.details" style="display: grid; gap: 8px; padding: 0 12px 12px;">
                            <n-input v-model="item.name" />
                            <n-textarea v-model="item.note" placeholder="A note; the row grows with it" :auto-rows="true" />
                        </div>
                    </template>
                </n-dragsort>
            </div>
            <h3>Order</h3>
            <code>{{ order }}</code>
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
                renderCollapse: true, renderDelete: true, confirmDelete: true,
            },
            form: {
                items: largeList(100).map((item, index) => ({ ...item, note: '', details: index % 3 !== 2 })), collapse: [],
            },
        };
    },

    computed: {

        order()
        {
            return this.form.items.slice(0, 8).map((item) => item.name).join(', ') + ', …';
        },

    },

    methods: {

        openAll()
        {
            this.form.collapse = this.form.items.map((item) => item.id);
        },

    },

};
</script>