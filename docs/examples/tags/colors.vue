<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-tag v-for="color in colors" :key="color" v-bind="binds" :color="color">
                    Colour {{ color }}
                </n-tag>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Colors } from "@demo-data";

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

        colors()
        {
            return Colors;
        },

    },

};
</script>