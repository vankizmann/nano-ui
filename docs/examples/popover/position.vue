<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Position">
                <n-select v-model="binds.position" :options="positions" />
            </n-form-item>
            <n-form-item label="Toggle">
                <n-switch v-model="binds.toggle">Close on a second click</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row" :key="'position-' + binds.position + '-' + binds.toggle">
                <n-button type="primary">Open popover</n-button>
                <n-popover v-bind="binds">
                    This popover opens at the chosen position.
                </n-popover>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, PopoverPositions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', position: 'bottom-center', toggle: false,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        positions()
        {
            return PopoverPositions;
        },

    },

};
</script>