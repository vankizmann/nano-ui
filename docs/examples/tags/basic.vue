<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Position">
                <n-select v-model="binds.iconPosition" :options="positions" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-tag v-for="tag in tags" :key="tag.label" v-bind="binds" :type="tag.type" :icon="tag.icon">
                    {{ tag.label }}
                </n-tag>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Positions, Tags } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', iconPosition: 'before',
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
            return Positions;
        },

        tags()
        {
            return Tags;
        },

    },

};
</script>