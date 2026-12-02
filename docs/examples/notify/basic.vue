<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button v-for="(label, type) in variants" :key="type" :type="type" @click="open(label, type)">{{ label }}</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Variants } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        variants()
        {
            return Variants;
        },

    },

    methods: {

        open(label, type)
        {
            const options = {
                text: label + ' notification', size: this.binds.size,
            };

            this.Notify.make(options, type);
        },

    },

};
</script>