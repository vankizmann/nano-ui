<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="danger" @click="confirm">Delete item</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'primary',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        types()
        {
            return Types;
        },

    },

    methods: {

        confirm()
        {
            const options = {
                text: 'Are you sure you want to delete this item?<br>This action cannot be undone.',
                size: this.binds.size,
            };

            this.Confirm.make(options, this.binds.type)
                .then(() => this.Alert.make('Item deleted!', 'success'))
                .catch(() => this.Notify.make('Operation cancelled.', 'warning'));
        },

    },

};
</script>