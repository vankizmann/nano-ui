<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Position">
                <n-select v-model="binds.position" :options="positions" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="open">Show notification</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Types, NotifyPositions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                position: 'top-end', type: 'success',
            },
        };
    },

    computed: {

        positions()
        {
            return NotifyPositions;
        },

        types()
        {
            return Types;
        },

    },

    methods: {

        open()
        {
            const options = {
                text: 'Operation successful!', position: this.binds.position,
            };

            this.Notify.make(options, this.binds.type);
        },

    },

};
</script>